#!/usr/bin/env python3
"""Testes do porteiro: tudo que tenta pular aprovação tem de ser BLOQUEADO.
Rodar: python3 scripts/central/test_portao.py   (usa uma pasta temporária, não toca em producao/)"""
import os
import subprocess
import sys
import tempfile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
PORTAO = os.path.join(AQUI, "portao.py")
tmp = tempfile.mkdtemp(prefix="central_teste_", dir=os.environ.get("TMPDIR"))
ENV = {**os.environ, "CENTRAL_PROD": os.path.join(tmp, "producao")}
falhas = 0


def run(*args):
    r = subprocess.run([sys.executable, PORTAO, *args], capture_output=True, text=True, env=ENV)
    return r.returncode, (r.stdout + r.stderr).strip()


def espera(ok, desc, *args):
    global falhas
    code, out = run(*args)
    passou = (code == 0) == ok
    falhas += not passou
    print(f"{'PASSOU' if passou else 'FALHOU'}  {'deve aceitar' if ok else 'deve bloquear'}: {desc}\n        -> {out.splitlines()[-1] if out else ''}")
    return out


# arquivos de teste ficam dentro do repositório (o hash usa caminho relativo à raiz)
d = tempfile.mkdtemp(prefix=".central_teste_", dir=RAIZ)
rot = os.path.join(d, "roteiro.md"); capa = os.path.join(d, "capa.png")
open(rot, "w").write("Du bist ...\n"); open(capa, "wb").write(b"PNG1")
try:
    espera(True, "criar produção", "novo", "t1", "--canal", "canal-alemao", "--tema", "Teste")
    espera(False, "segunda produção ativa no mesmo canal", "novo", "t2", "--canal", "canal-alemao", "--tema", "X")
    espera(False, "pedir capa sem roteiro aprovado", "pedir", "capa", capa)
    espera(False, "produzir sem aprovação", "checar", "producao")
    cod = espera(True, "pedir aprovação do roteiro", "pedir", "roteiro", rot).splitlines()[-1]
    espera(False, "aprovar com código errado", "aprovar", "roteiro", "R-000000")
    espera(False, "aprovar a capa quando o pedido é do roteiro", "aprovar", "capa", cod)
    open(rot, "a").write("mudança escondida\n")
    espera(False, "aprovar depois de mudar o roteiro", "aprovar", "roteiro", cod)
    cod = espera(True, "pedir de novo (ajustes)", "ajustes", "roteiro", "--nota", "mudou")
    cod = espera(True, "novo pedido do roteiro", "pedir", "roteiro", rot).splitlines()[-1]
    espera(True, "aprovar com o código certo (minúsculo)", "aprovar", "roteiro", cod.lower())
    espera(False, "produzir sem capa aprovada", "checar", "producao")
    espera(False, "marcar revisão antes da produção", "marcar", "revisao")
    ccod = espera(True, "pedir aprovação da capa", "pedir", "capa", capa).splitlines()[-1]
    espera(False, "aprovar a capa com o código do roteiro", "aprovar", "capa", cod)
    espera(True, "aprovar a capa", "aprovar", "capa", ccod)
    espera(True, "liberar produção", "checar", "producao")
    open(rot, "a").write("editado depois\n")
    espera(False, "produzir com roteiro alterado depois de aprovado", "checar", "producao")
    espera(True, "ajustes no roteiro (invalida capa)", "ajustes", "roteiro", "--nota", "x")
    cod = espera(True, "re-pedir roteiro", "pedir", "roteiro", rot).splitlines()[-1]
    espera(True, "re-aprovar roteiro", "aprovar", "roteiro", cod)
    espera(False, "produzir sem re-aprovar a capa", "checar", "producao")
    velho = ccod
    ccod = espera(True, "re-pedir capa", "pedir", "capa", capa).splitlines()[-1]
    if ccod == velho:
        falhas += 1; print("FALHOU  código da capa deveria mudar com roteiro novo")
    espera(False, "aprovar capa com o código antigo", "aprovar", "capa", velho)
    espera(True, "re-aprovar capa", "aprovar", "capa", ccod)
    espera(False, "entregar sem revisão", "marcar", "entrega")
    espera(True, "marcar produção", "marcar", "producao")
    espera(True, "marcar revisão", "marcar", "revisao")
    espera(True, "marcar entrega", "marcar", "entrega")
    espera(True, "nova produção depois de entregue", "novo", "t3", "--canal", "canal-alemao", "--tema", "Y")
finally:
    for f in os.listdir(d):
        os.remove(os.path.join(d, f))
    os.rmdir(d)

print(f"\n{'TUDO OK' if not falhas else f'{falhas} FALHA(S)'}")
sys.exit(1 if falhas else 0)
