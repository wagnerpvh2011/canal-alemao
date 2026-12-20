#!/usr/bin/env python3
"""Porteiro das aprovações da central de produção.

O estado de cada produção fica em producao/<id>/estado.json (versionado no git).
Nenhuma etapa avança sem passar por aqui:

  portao.py novo <id> --canal canal-alemao --tema "Ludwig II." [--formato short]
  portao.py pedir roteiro|capa <arquivo> [<arquivo> ...]  -> grava o hash e mostra o código
  portao.py aprovar roteiro|capa <CODIGO> [--nota "texto do usuário"]
  portao.py ajustes roteiro|capa --nota "o que mudar"      -> volta para "em produção" daquela etapa
  portao.py checar roteiro|capa|producao|revisao|entrega   -> sai com erro se faltar aprovação
  portao.py marcar producao|revisao|entrega                -> registra que a etapa terminou
  portao.py cancelar --nota "motivo"
  portao.py status [<id>]
  portao.py ativo                                          -> mostra a produção em andamento (ou "nenhuma")

Regras garantidas pelo código:
- Uma produção ativa por canal.
- O código de aprovação vem do hash dos arquivos; se um arquivo mudar depois de
  aprovado, a aprovação deixa de valer e "checar" bloqueia.
- A capa só pode ser pedida com o roteiro aprovado; a produção só começa com os dois.
Regra que o código NÃO consegue garantir (fica na skill central-producao):
- "aprovar" só pode ser chamado depois de uma mensagem DIGITADA pelo usuário com o código.
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PROD = os.environ.get("CENTRAL_PROD", os.path.join(RAIZ, "producao"))
FINAIS = {"entregue", "cancelado"}
PREFIXO = {"roteiro": "R", "capa": "C"}


def agora():
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")


def falha(msg):
    print(f"BLOQUEADO: {msg}", file=sys.stderr)
    sys.exit(1)


def caminho(pid):
    return os.path.join(PROD, pid, "estado.json")


def ler(pid):
    p = caminho(pid)
    if not os.path.exists(p):
        falha(f"produção '{pid}' não existe")
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def gravar(e):
    e["atualizado"] = agora()
    p = caminho(e["id"])
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(e, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, p)


def todas():
    if not os.path.isdir(PROD):
        return []
    out = []
    for d in sorted(os.listdir(PROD)):
        p = caminho(d)
        if os.path.exists(p):
            with open(p, encoding="utf-8") as f:
                out.append(json.load(f))
    return out


def ativa(canal=None):
    for e in todas():
        if e["status"] not in FINAIS and (canal is None or e["canal"] == canal):
            return e
    return None


def atual():
    e = ativa()
    if not e:
        falha("nenhuma produção ativa (use 'novo')")
    return e


def hash_arquivos(base, arquivos, sal=""):
    h = hashlib.sha256(sal.encode())
    rel = []
    for a in sorted(arquivos):
        ab = a if os.path.isabs(a) else os.path.join(RAIZ, a)
        if not os.path.isfile(ab):
            falha(f"arquivo não encontrado: {a}")
        r = os.path.relpath(ab, RAIZ)
        rel.append(r)
        h.update(r.encode())
        h.update(b"\0")
        with open(ab, "rb") as f:
            h.update(f.read())
        h.update(b"\0")
    return h.hexdigest(), rel


def codigo(etapa, hx):
    return f"{PREFIXO[etapa]}-{hx[:6].upper()}"


def aprovacao_valida(e, etapa):
    """Devolve None se a aprovação vale, ou o motivo do bloqueio."""
    a = e["aprovacoes"].get(etapa)
    if not a:
        return f"{etapa} ainda não foi aprovado"
    hx, _ = hash_arquivos(RAIZ, a["arquivos"], a.get("sal", ""))
    if hx != a["hash"]:
        return f"{etapa} mudou depois de aprovado (código {a['codigo']}); peça aprovação de novo"
    return None


def historico(e, evento, **extra):
    e["historico"].append({"quando": agora(), "evento": evento, **extra})


# ---------- comandos ----------

def c_novo(a):
    outra = ativa(a.canal)
    if outra:
        falha(f"já existe produção ativa no canal: {outra['id']} (status {outra['status']})")
    os.makedirs(os.path.join(PROD, a.id), exist_ok=True)
    if os.path.exists(caminho(a.id)):
        falha(f"produção '{a.id}' já existe")
    e = {
        "id": a.id, "canal": a.canal, "tema": a.tema, "formato": a.formato,
        "status": "roteiro_em_producao", "criado": agora(),
        "pedidos": {}, "aprovacoes": {}, "etapas": {}, "historico": [],
    }
    historico(e, "novo", tema=a.tema)
    gravar(e)
    print(f"OK: produção {a.id} criada ({a.tema})")


def c_pedir(a):
    e = atual()
    if a.etapa == "capa":
        m = aprovacao_valida(e, "roteiro")
        if m:
            falha(m)
    if a.etapa in e["aprovacoes"]:
        falha(f"{a.etapa} já está aprovado; para trocar, use 'ajustes {a.etapa}' antes")
    # a capa fica amarrada ao roteiro aprovado: roteiro novo => código de capa novo
    sal = e["aprovacoes"]["roteiro"]["hash"] if a.etapa == "capa" else ""
    hx, rel = hash_arquivos(RAIZ, a.arquivos, sal)
    cod = codigo(a.etapa, hx)
    e["pedidos"][a.etapa] = {"codigo": cod, "hash": hx, "sal": sal, "arquivos": rel, "quando": agora()}
    e["status"] = f"aguardando_{a.etapa}"
    historico(e, f"pedir_{a.etapa}", codigo=cod)
    gravar(e)
    print(cod)


def c_aprovar(a):
    e = atual()
    p = e["pedidos"].get(a.etapa)
    if not p or e["status"] != f"aguardando_{a.etapa}":
        falha(f"não há pedido de aprovação de {a.etapa} em aberto (status: {e['status']})")
    cod = a.codigo.strip().upper()
    if cod != p["codigo"]:
        falha(f"código {cod} não confere com o pedido atual ({p['codigo']})")
    hx, _ = hash_arquivos(RAIZ, p["arquivos"], p.get("sal", ""))
    if hx != p["hash"]:
        falha(f"os arquivos de {a.etapa} mudaram depois do pedido; peça de novo")
    e["aprovacoes"][a.etapa] = {**p, "aprovado": agora(), "nota": a.nota or ""}
    e["status"] = "capa_em_producao" if a.etapa == "roteiro" else "producao"
    historico(e, f"aprovar_{a.etapa}", codigo=cod, nota=a.nota or "")
    gravar(e)
    print(f"OK: {a.etapa} aprovado ({cod})")


def c_ajustes(a):
    e = atual()
    if a.etapa == "roteiro" and "capa" in e["aprovacoes"]:
        e["aprovacoes"].pop("capa")  # roteiro novo invalida a capa
    e["aprovacoes"].pop(a.etapa, None)
    e["pedidos"].pop(a.etapa, None)
    e["etapas"] = {}
    e["status"] = f"{a.etapa}_em_producao"
    historico(e, f"ajustes_{a.etapa}", nota=a.nota)
    gravar(e)
    print(f"OK: {a.etapa} volta para produção")


ORDEM = ["producao", "revisao", "entrega"]


def c_checar(a):
    e = atual()
    if a.etapa == "roteiro":
        print("OK")
        return
    m = aprovacao_valida(e, "roteiro")
    if m:
        falha(m)
    if a.etapa == "capa":
        print("OK")
        return
    m = aprovacao_valida(e, "capa")
    if m:
        falha(m)
    i = ORDEM.index(a.etapa)
    for ant in ORDEM[:i]:
        if ant not in e["etapas"]:
            falha(f"etapa '{ant}' ainda não terminou")
    print("OK")


def c_marcar(a):
    c_checar(a)
    e = atual()
    e["etapas"][a.etapa] = agora()
    i = ORDEM.index(a.etapa)
    e["status"] = "entregue" if a.etapa == "entrega" else ORDEM[i + 1]
    historico(e, f"fim_{a.etapa}")
    gravar(e)
    print(f"OK: {a.etapa} concluída; status {e['status']}")


def c_cancelar(a):
    e = atual()
    e["status"] = "cancelado"
    historico(e, "cancelar", nota=a.nota)
    gravar(e)
    print("OK: cancelada")


def c_status(a):
    e = ler(a.id) if a.id else atual()
    print(json.dumps({k: e[k] for k in ("id", "canal", "tema", "formato", "status")}, ensure_ascii=False))
    for et in ("roteiro", "capa"):
        if et in e["aprovacoes"]:
            m = aprovacao_valida(e, et)
            print(f"  {et}: aprovado {e['aprovacoes'][et]['codigo']}" + (f" (INVÁLIDO: {m})" if m else ""))
        elif et in e["pedidos"]:
            print(f"  {et}: aguardando {e['pedidos'][et]['codigo']}")
    for et in ORDEM:
        if et in e["etapas"]:
            print(f"  {et}: concluída {e['etapas'][et]}")


def c_ativo(a):
    e = ativa(a.canal)
    print(f"{e['id']} {e['status']}" if e else "nenhuma")


def main():
    ap = argparse.ArgumentParser(description="Porteiro das aprovações")
    sp = ap.add_subparsers(dest="cmd", required=True)
    p = sp.add_parser("novo"); p.add_argument("id"); p.add_argument("--canal", required=True)
    p.add_argument("--tema", required=True); p.add_argument("--formato", default="short"); p.set_defaults(f=c_novo)
    p = sp.add_parser("pedir"); p.add_argument("etapa", choices=["roteiro", "capa"]); p.add_argument("arquivos", nargs="+"); p.set_defaults(f=c_pedir)
    p = sp.add_parser("aprovar"); p.add_argument("etapa", choices=["roteiro", "capa"]); p.add_argument("codigo")
    p.add_argument("--nota"); p.set_defaults(f=c_aprovar)
    p = sp.add_parser("ajustes"); p.add_argument("etapa", choices=["roteiro", "capa"]); p.add_argument("--nota", required=True); p.set_defaults(f=c_ajustes)
    p = sp.add_parser("checar"); p.add_argument("etapa", choices=["roteiro", "capa"] + ORDEM); p.set_defaults(f=c_checar)
    p = sp.add_parser("marcar"); p.add_argument("etapa", choices=ORDEM); p.set_defaults(f=c_marcar)
    p = sp.add_parser("cancelar"); p.add_argument("--nota", required=True); p.set_defaults(f=c_cancelar)
    p = sp.add_parser("status"); p.add_argument("id", nargs="?"); p.set_defaults(f=c_status)
    p = sp.add_parser("ativo"); p.add_argument("--canal"); p.set_defaults(f=c_ativo)
    a = ap.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
