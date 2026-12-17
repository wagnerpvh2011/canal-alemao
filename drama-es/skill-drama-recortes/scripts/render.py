#!/usr/bin/env python3
# Daniel · @danielg_49
"""Render de dramas en recortes 2D.

Uso básico:
    python3 scripts/render.py plantillas/muestra.json -o video.mp4
"""
import argparse
import json
import math
import multiprocessing as mp
import os
import shutil
import subprocess
import sys
import tempfile
import time
import wave

import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)

import rc_voz as V  # noqa: E402

FPS = 30
POS = {"izq": 0.30, "centro": 0.50, "der": 0.70, "izq2": 0.15, "der2": 0.85}
EMOCIONES = ["neutra", "serio", "feliz", "triste", "llorando", "enfadado", "sorpresa", "miedo", "preocupado"]
PLANOS = ["general", "medio", "cara"]
LEAD = 0.6       # silencio al principio de cada escena
COLA = 0.7       # silencio al final de cada escena
HUECO = 0.38     # pausa entre líneas


def suave(x):
    x = min(1.0, max(0.0, x))
    return x * x * (3 - 2 * x)


def salida_cubica(x):
    x = min(1.0, max(0.0, x))
    return 1 - (1 - x) ** 3


class ErrorGuion(Exception):
    pass


# ============================================================ lectura y validación

def cargar(ruta):
    try:
        cfg = json.load(open(ruta, encoding="utf-8"))
    except FileNotFoundError:
        raise ErrorGuion("No encuentro el fichero de escenas «%s»." % ruta)
    except json.JSONDecodeError as e:
        raise ErrorGuion("El JSON de escenas tiene un fallo en la línea %d: %s" % (e.lineno, e.msg))
    cfg.setdefault("titulo", "Sin título")
    cfg.setdefault("personajes", {})
    cfg.setdefault("voz", {})
    if not cfg.get("escenas"):
        raise ErrorGuion("El fichero no tiene la lista «escenas».")
    base = os.path.dirname(os.path.abspath(ruta))
    cfg["_base"] = base
    return cfg


def validar(cfg):
    from rc_escenario import ESCENARIOS
    ids = set(cfg["personajes"].keys())
    for i, e in enumerate(cfg["escenas"], 1):
        e.setdefault("tipo", "capitulo" if "texto" in e and "escenario" not in e else "escena")
        if e["tipo"] == "escena":
            if e.get("escenario") not in ESCENARIOS:
                raise ErrorGuion("Escena %d: el escenario «%s» no existe. Usa uno de: %s." % (
                    i, e.get("escenario"), ", ".join(ESCENARIOS)))
            if e.get("hora", "dia") not in ("dia", "tarde", "noche"):
                raise ErrorGuion("Escena %d: «hora» tiene que ser dia, tarde o noche." % i)
        pers = []
        for p in e.get("personajes", []):
            p = {"id": p} if isinstance(p, str) else dict(p)
            if p.get("id") not in ids:
                raise ErrorGuion("Escena %d: el personaje «%s» no está definido en «personajes»." % (i, p.get("id")))
            pers.append(p)
        e["personajes"] = pers
        e.setdefault("lineas", [])
        en_escena = {p["id"] for p in pers}
        for j, l in enumerate(e["lineas"], 1):
            if "texto" not in l:
                raise ErrorGuion("Escena %d, línea %d: falta «texto»." % (i, j))
            l.setdefault("quien", "narrador")
            if l["quien"] != "narrador" and l["quien"] not in en_escena:
                raise ErrorGuion("Escena %d, línea %d: «%s» habla pero no sale en la escena." % (i, j, l["quien"]))
            if l.get("emocion", "neutra") not in EMOCIONES:
                raise ErrorGuion("Escena %d, línea %d: emoción «%s» desconocida (%s)." % (
                    i, j, l["emocion"], ", ".join(EMOCIONES)))
            if l.get("plano", "auto") not in PLANOS + ["auto"]:
                raise ErrorGuion("Escena %d, línea %d: «plano» tiene que ser general, medio o cara." % (i, j))
        if e.get("narra") and e["narra"] not in en_escena:
            raise ErrorGuion("Escena %d: «narra» apunta a un personaje que no sale en la escena." % i)
    return cfg


# ============================================================ línea de tiempo (voz, tiempos, subtítulos)

def voz_de(cfg, quien):
    """Kokoro: am_michael para todos salvo que el personaje traiga su propia voz.
    edge (opcional): narrador y voces por género."""
    v = cfg["voz"]
    por_defecto = cfg["_voz"]
    ficha = cfg["personajes"].get(quien, {}) if quien != "narrador" else {}
    if ficha.get("voz"):
        return ficha["voz"]
    if cfg["_motor"] == "edge":
        if quien == "narrador":
            return v.get("narrador_edge", "es-ES-AlvaroNeural")
        return v.get("mujer_edge", "es-ES-ElviraNeural") if ficha.get("genero") == "f" else v.get("narrador_edge", "es-ES-AlvaroNeural")
    return por_defecto


def ruta_rel(cfg, r):
    return r if os.path.isabs(r) else os.path.join(cfg["_base"], r)


def preparar(cfg, args, tmp):
    """Calcula duraciones, tiempos de palabra y subtítulos, y escribe el audio de cada escena."""
    from rc_texto import trocear
    motor = cfg["_motor"]
    if args.sin_voz:
        motor = "ninguna"
    escenas = cfg["escenas"]
    audio_global = cfg.get("audio_global")
    if audio_global:
        motor = "usuario"
    if any(e.get("audio") for e in escenas):
        motor = "usuario"

    sintetizado = {}
    if motor in ("kokoro", "edge", "piper"):
        pedidos = []
        for i, e in enumerate(escenas):
            for j, l in enumerate(e["lineas"]):
                pedidos.append(((i, j), l["texto"], voz_de(cfg, l["quien"]), l.get("emocion", "neutra")))
        cache = args.cache or os.path.join(AQUI, "..", ".cache_voz")
        try:
            if motor == "kokoro":
                sintetizado = V.sintetizar_kokoro(pedidos, cache, cfg["_velocidad"])
            elif motor == "edge":
                sintetizado = V.sintetizar_edge(pedidos, cache)
            else:
                sintetizado = V.sintetizar_piper(pedidos, cache, cfg["voz"].get("modelo_piper"))
        except Exception as ex:
            if args.estricto:
                sys.exit("Error: no he podido generar la voz (%s)" % ex)
            print("  Aviso: no he podido generar la voz (%s)." % ex)
            print("  Sigo en silencio con duraciones estimadas (2,6 palabras por segundo).")
            motor = "ninguna"
            sintetizado = {}

    # audio global: se corta por escenas según el número de palabras
    trozos_globales = {}
    if audio_global:
        x = V.decodificar(ruta_rel(cfg, audio_global))
        con_voz = [i for i, e in enumerate(escenas) if e["lineas"]]
        pesos = [sum(len(V.palabras_de(l["texto"])) for l in escenas[i]["lineas"]) for i in con_voz]
        for i, (a, b) in zip(con_voz, V.cortar_por_silencios(x, pesos)):
            trozos_globales[i] = x[int(a * V.SR):int(b * V.SR)]

    resultado = []
    for i, e in enumerate(escenas):
        sc = {"idx": i, "tipo": e["tipo"], "lineas": []}
        for k in ("escenario", "hora", "flashback", "transicion", "texto", "subtexto", "narra", "personajes", "plano_inicial"):
            if k in e:
                sc[k] = e[k]
        sc.setdefault("hora", "dia")
        sc.setdefault("flashback", False)
        lineas = e["lineas"]
        voz_usuario = None
        if i in trozos_globales:
            voz_usuario = trozos_globales[i]
        elif e.get("audio"):
            voz_usuario = V.decodificar(ruta_rel(cfg, e["audio"]))

        lead = 1.0 if e["tipo"] == "capitulo" else LEAD
        piezas = []   # (inicio_s, array int16)
        cursor = lead
        if voz_usuario is not None and lineas:
            ini, fin = V.rango_con_voz(voz_usuario)
            dur_audio = len(voz_usuario) / V.SR
            piezas.append((lead, voz_usuario))
            todas = [w for l in lineas for w in V.palabras_de(l["texto"])]
            ref = []
            if args.whisper:
                tmpwav = os.path.join(tmp, "ref_%d.wav" % i)
                _escribir_wav(tmpwav, voz_usuario)
                ref = V.tiempos_whisper(tmpwav)
            starts = V.repartir_tiempos(todas, ref, fin - ini) if not ref else V.repartir_tiempos(todas, ref, 0)
            if not ref:
                starts = [s + ini for s in starts]
            n0 = 0
            for j, l in enumerate(lineas):
                pal = V.palabras_de(l["texto"])
                t0 = lead + starts[n0]
                n0 += len(pal)
                t1 = lead + (starts[n0] if n0 < len(starts) else fin) - (0.05 if n0 < len(starts) else 0)
                rel = [lead + starts[n0 - len(pal) + q] - t0 for q in range(len(pal))]
                sc["lineas"].append(_linea(l, t0, max(t1, t0 + 0.6), pal, rel))
            cursor = lead + dur_audio
        else:
            for j, l in enumerate(lineas):
                pal = V.palabras_de(l["texto"])
                if (i, j) in sintetizado:
                    ruta, marcas = sintetizado[(i, j)]
                    x = V.decodificar(ruta)
                    dur = len(x) / V.SR + 0.05
                    piezas.append((cursor, x))
                    if not marcas and args.whisper:
                        marcas = V.tiempos_whisper(ruta)
                    rel = V.repartir_tiempos(pal, marcas, dur)
                else:
                    dur = V.estimar_duracion(l["texto"])
                    rel = V.repartir_tiempos(pal, [], dur)
                sc["lineas"].append(_linea(l, cursor, cursor + dur, pal, rel))
                cursor += dur + l.get("pausa", HUECO)
            cursor -= HUECO if lineas else 0
        if e["tipo"] == "capitulo" and not lineas:
            dur_total = max(e.get("duracion", 3.6), 2.5)
        else:
            dur_total = cursor + COLA
            dur_total = max(dur_total, e.get("duracion_min", 2.5))
        if e.get("duracion"):
            dur_total = e["duracion"]
        nfr = int(math.ceil(dur_total * cfg["_fps"]))
        sc["frames"] = nfr
        sc["dur"] = nfr / cfg["_fps"]
        # subtítulos por trozos
        for l in sc["lineas"]:
            pal = l["pal"]
            l["subs"] = []
            tr = trocear(pal)
            for q, (a, b) in enumerate(tr):
                ta = l["t0"] + l["rel"][a]
                tb = (l["t0"] + l["rel"][tr[q + 1][0]]) if q + 1 < len(tr) else l["t1"] + 0.12
                l["subs"].append((ta, tb, " ".join(pal[a:b])))
        # audio de la escena
        total = int(round(sc["dur"] * V.SR))
        mezcla = np.zeros(total, dtype=np.int16)
        for t, x in piezas:
            a = int(t * V.SR)
            n = max(0, min(len(x), total - a))
            mezcla[a:a + n] = x[:n]
        ruta_wav = os.path.join(tmp, "audio_%03d.wav" % i)
        _escribir_wav(ruta_wav, mezcla)
        sc["wav"] = ruta_wav
        sc["con_voz"] = bool(piezas)
        resultado.append(sc)
    return resultado, motor


def _linea(l, t0, t1, pal, rel):
    return {"quien": l["quien"], "texto": l["texto"], "emocion": l.get("emocion", "neutra"),
            "plano": l.get("plano", "auto"), "reacciones": l.get("reacciones", {}), "pose": l.get("pose"),
            "t0": t0, "t1": t1, "pal": pal, "rel": rel}


def _escribir_wav(ruta, x):
    with wave.open(ruta, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(V.SR)
        w.writeframes(np.asarray(x, dtype=np.int16).tobytes())


# ============================================================ dibujo de una escena

_TEX = {}


def textura_papel(ancho, alto, semilla=7):
    """Textura de papel (fibras y manchas suaves) para multiplicar sobre el fotograma. Se calcula una vez."""
    import cairo
    from PIL import Image as _Im
    k = (ancho, alto)
    if k in _TEX:
        return _TEX[k]
    r = np.random.default_rng(semilla)
    m = 12
    H, Wd = alto + 2 * m, ancho + 2 * m
    from PIL import ImageFilter as _If
    fino = r.normal(128, 40, (H, Wd)).clip(0, 255).astype(np.uint8)
    fino = (np.asarray(_Im.fromarray(fino).filter(_If.GaussianBlur(1.6)), dtype=np.float32) - 128) / 14.0
    # manchas grandes: ruido pequeño escalado
    gr = r.normal(0, 1, (max(2, H // 90), max(2, Wd // 90))).astype(np.float32)
    gr = np.asarray(_Im.fromarray(gr).resize((Wd, H), _Im.BICUBIC), dtype=np.float32)
    fib = r.normal(0, 1, (H, max(2, Wd // 6))).astype(np.float32)
    fib = np.asarray(_Im.fromarray(fib).resize((Wd, H), _Im.BILINEAR), dtype=np.float32)
    v = 1.0 - 0.022 * np.abs(fino) - 0.03 * (gr - gr.min()) / (np.ptp(gr) + 1e-6) - 0.018 * np.abs(fib)
    v = np.clip(v, 0.80, 1.0)
    arr = np.empty((H, Wd, 4), dtype=np.uint8)
    arr[..., 0] = (v * 236 + 19 * v).clip(0, 255)   # B (un poco más cálido en R)
    arr[..., 1] = (v * 250).clip(0, 255)
    arr[..., 2] = (v * 255).clip(0, 255)
    arr[..., 3] = 255
    surf = cairo.ImageSurface.create_for_data(memoryview(arr), cairo.FORMAT_ARGB32, Wd, H, Wd * 4)
    _TEX[k] = (surf, arr, m)
    return _TEX[k]


def render_escena(trabajo):
    """Renderiza una escena a un mp4 sin audio. Se ejecuta en un proceso aparte."""
    sc, personajes, ancho, alto, fps, destino, solo_t = trabajo
    import cairo
    import rc_escenario as E
    import rc_personaje as Pn
    import rc_texto as T

    S = alto / 1080.0
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, ancho, alto)
    buf = np.ndarray(shape=(alto, ancho, 4), dtype=np.uint8, buffer=surf.get_data())
    subs = T.Subtitulos(ancho, alto)
    papel = sc.get("papel", True)
    capa = cairo.ImageSurface(cairo.FORMAT_ARGB32, ancho, alto) if papel else None
    capa_a = np.ndarray(shape=(alto, ancho, 4), dtype=np.uint8, buffer=capa.get_data())[..., 3] if papel else None
    tex = textura_papel(ancho, alto) if papel else None
    PARALAJE = 0.82 if papel else 1.0
    lineas = sc["lineas"]
    tipo = sc["tipo"]
    hora = sc.get("hora", "dia")
    flash = sc.get("flashback", False)
    nfr = sc["frames"]
    dur = sc["dur"]
    rng = np.random.default_rng(1000 + sc["idx"])

    # ---------- personajes de la escena
    chars = []
    n = len(sc.get("personajes", []))
    for k, p in enumerate(sc.get("personajes", [])):
        ficha = Pn.normalizar(personajes[p["id"]])
        pos = p.get("pos")
        if pos is None:
            pos = {1: [0.5], 2: [0.30, 0.70], 3: [0.2, 0.5, 0.8]}.get(n, [0.12 + 0.76 * q / max(1, n - 1) for q in range(n)])[k]
        fx = POS[pos] if isinstance(pos, str) else float(pos)
        chars.append(dict(id=p["id"], ficha=ficha, x=fx * 1920, entra=p.get("entra"), sale=p.get("sale"),
                          expr0=p.get("expresion", "neutra"), pose=p.get("pose", "abajo"),
                          escala=float(p.get("escala", 1.15)), fase=rng.uniform(0, 6.28), ev=[]))
    por_id = {c["id"]: c for c in chars}
    narra = sc.get("narra")
    xs = [c["x"] for c in chars]
    for c in chars:
        otros = [o["x"] for o in chars if o is not c]
        c["mira"] = (1 if (sum(otros) / len(otros) if otros else 960) > c["x"] else -1) * (1.0 if otros else 0.25)
        if not otros:
            c["mira"] = 0.25 if c["x"] < 960 else -0.25
        c["lado"] = 1 if c["mira"] >= 0 else -1
        # eventos de expresión
        c["ev"] = [(-1.0, c["expr0"])]
        # parpadeos deterministas
        t, bl = 0.7 + rng.uniform(0, 2.0), []
        while t < dur + 5:
            bl.append(t)
            t += rng.uniform(2.4, 5.2)
        c["parp"] = bl
    for l in lineas:
        habla = l["quien"] if l["quien"] in por_id else (narra if narra in por_id else None)
        if habla and l["emocion"] != "neutra" or (habla and l["quien"] != "narrador"):
            por_id[habla]["ev"].append((l["t0"] - 0.1, l["emocion"]))
        for cid, emo in (l["reacciones"] or {}).items():
            if cid in por_id:
                por_id[cid]["ev"].append((l["t0"] + 0.15, emo))
        if l.get("pose") and habla:
            por_id[habla].setdefault("poses", []).append((l["t0"], l["pose"]))
    for c in chars:
        c["ev"].sort()

    # ---------- cámara
    def plano_de(l):
        if l["plano"] != "auto":
            return l["plano"]
        if l["quien"] == "narrador":
            return "general"
        if l["emocion"] in ("sorpresa", "miedo", "enfadado", "llorando"):
            return "cara"
        return "medio"

    def foco_de(l):
        cid = l["quien"] if l["quien"] in por_id else (narra if narra in por_id else None)
        if cid:
            return por_id[cid]["x"]
        return sum(xs) / len(xs) if xs else 960

    ZOOM = {"general": (1.0, 1.07, 540), "medio": (1.42, 1.55, 610), "cara": (2.1, 2.45, 520)}
    llaves = []
    zmax = 1.1
    for l in lineas:
        pl = plano_de(l)
        z0, z1, fy = ZOOM[pl]
        fx = foco_de(l) if (pl != "general" or alto > ancho) else 960 + (foco_de(l) - 960) * 0.25
        llaves.append((l["t0"] + 0.15, z0, fx, fy))
        llaves.append((l["t1"], z1, fx, fy))
        zmax = max(zmax, z1)
    if not llaves:
        llaves = [(0.0, 1.0, 960, 540), (dur, 1.07, 960, 540)]
        if xs and alto > ancho:
            llaves = [(0.0, 1.0, sum(xs) / len(xs), 540), (dur, 1.07, sum(xs) / len(xs), 540)]
    elif llaves[0][0] > 0.3:
        llaves.insert(0, (0.0, llaves[0][1] * 0.97 if llaves[0][1] > 1.0 else 1.0, llaves[0][2], llaves[0][3]))

    def camara(t):
        if t <= llaves[0][0]:
            z, fx, fy = llaves[0][1:]
        elif t >= llaves[-1][0]:
            z, fx, fy = llaves[-1][1:]
        else:
            for a, b in zip(llaves, llaves[1:]):
                if a[0] <= t <= b[0]:
                    if b[0] - a[0] < 1e-6:
                        u = 1.0
                    else:
                        u = (t - a[0]) / (b[0] - a[0])
                    # dentro de una línea el push-in es lineal; entre líneas, suave
                    u = u if a[1:] != b[1:] and False else u
                    mismo_plano = abs(a[3] - b[3]) < 1 and abs(a[2] - b[2]) < 1 and abs(b[1] - a[1]) < 0.3
                    u = u if mismo_plano else suave(u)
                    z = a[1] + (b[1] - a[1]) * u
                    fx = a[2] + (b[2] - a[2]) * u
                    fy = a[3] + (b[3] - a[3]) * u
                    break
        vw, vh = ancho / (S * z), alto / (S * z)
        fx = min(max(fx, vw / 2), 1920 - vw / 2)
        fy = min(max(fy, vh / 2), 1080 - vh / 2)
        return z, fx, fy

    # ---------- fondo en caché
    fondo = None
    if tipo == "escena":
        sobre = S * min(2.6, max(1.1, zmax * 1.02))
        fondo = E.construir_fondo(sc["escenario"], hora, sobre)
        o = sobre
        luz_base = E.luz_de(hora, sc["escenario"])
        luz_pers = tuple(1 + (v - 1) * 0.78 for v in luz_base)
    tarjeta = None
    if tipo == "capitulo":
        tarjeta = T.tarjeta_capitulo(ancho, alto, sc.get("texto", ""), sc.get("subtexto", ""))

    # ---------- envolvente de boca
    env = np.zeros(nfr, dtype=np.float32)
    habla_f = {c["id"]: np.zeros(nfr, dtype=np.float32) for c in chars}
    t_f = np.arange(nfr) / fps
    wav = None
    if sc.get("con_voz"):
        with wave.open(sc["wav"], "rb") as w:
            wav = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
        ventana = int(V.SR / fps)
        centros = (t_f * V.SR).astype(int)
        raw = np.zeros(nfr, dtype=np.float32)
        for f, c0 in enumerate(centros):
            seg = wav[max(0, c0 - ventana): c0 + ventana]
            raw[f] = math.sqrt(float((seg ** 2).mean())) if len(seg) else 0.0
        act = raw[raw > raw.max() * 0.05]
        ref = np.percentile(act, 85) if len(act) else 1.0
        raw = np.clip(raw / (ref * 1.05 + 1e-6), 0, 1) ** 0.75
        prev = 0.0
        for f in range(nfr):
            prev = raw[f] if raw[f] > prev else prev * 0.55 + raw[f] * 0.45
            env[f] = prev
    else:
        for l in lineas:
            for q, w0 in enumerate(l["rel"]):
                a = l["t0"] + w0
                b = (l["t0"] + l["rel"][q + 1] - 0.05) if q + 1 < len(l["rel"]) else l["t1"]
                m = (t_f >= a) & (t_f < b)
                tt = t_f[m] - a
                env[m] = 0.30 + 0.70 * np.abs(np.sin(2 * math.pi * 3.6 * tt + q))
    quien_habla = np.full(nfr, "", dtype=object)
    for l in lineas:
        cid = l["quien"] if l["quien"] in por_id else (narra if narra in por_id else "")
        if not cid:
            continue
        m = (t_f >= l["t0"] - 0.02) & (t_f <= l["t1"] + 0.05)
        quien_habla[m] = cid
        # gesto suavizado: sube 0.35 s antes de hablar y baja 0.5 s después
        up = np.clip((t_f - (l["t0"] - 0.1)) / 0.35, 0, 1)
        dn = np.clip(((l["t1"] + 0.3) - t_f) / 0.5, 0, 1)
        habla_f[cid] = np.maximum(habla_f[cid], np.minimum(up, dn).astype(np.float32))

    # ---------- ayudas
    def expresion(c, t):
        ev = c["ev"]
        i = 0
        while i + 1 < len(ev) and ev[i + 1][0] <= t:
            i += 1
        actual = ev[i]
        ant = ev[i - 1][1] if i > 0 else actual[1]
        u = suave((t - actual[0]) / 0.35)
        return Pn.mezclar_expresion(ant, actual[1], u)

    def parpadeo(c, t):
        for b in c["parp"]:
            if b <= t < b + 0.18:
                u = (t - b) / 0.18
                return 1 - abs(2 * u - 1)
            if b > t:
                break
        return 0.0

    def desplazamiento(c, t):
        """x extra al entrar o salir y balanceo al caminar."""
        dx, bob = 0.0, 0.0
        if c["entra"]:
            ini = -300 - c["x"] if c["entra"] == "izq" else 2220 - c["x"]
            u = (t - 0.15) / 1.3
            if u < 1:
                dx = ini * (1 - salida_cubica(u))
                bob = abs(math.sin(t * 7.5)) * 9 if u > 0 else 0
        if c["sale"]:
            fin = -300 - c["x"] if c["sale"] == "izq" else 2220 - c["x"]
            u = (t - (dur - 1.5)) / 1.3
            if u > 0:
                dx = fin * suave(u)
                bob = abs(math.sin(t * 7.5)) * 9 if u < 1 else 0
        return dx, bob

    # vignette: gradiente radial
    diag = math.hypot(ancho, alto)

    def viñeta(ctx, fuerza):
        g = cairo.RadialGradient(ancho / 2, alto / 2, diag * 0.22, ancho / 2, alto / 2, diag * 0.62)
        g.add_color_stop_rgba(0, 0.05, 0, 0.08, 0)
        g.add_color_stop_rgba(1, 0.05, 0, 0.08, fuerza)
        ctx.set_source(g)
        ctx.paint()

    # grano para flashback
    # flashback: blanco y negro con cairo (rápido) y un grano fijo y suave.
    # Un grano que cambia en cada fotograma haría que el mp4 pesara cientos de MB.
    grano = None
    if flash:
        from PIL import Image as _Im, ImageFilter as _If
        g0 = rng.normal(128, 46, size=(alto, ancho)).clip(0, 255).astype(np.uint8)
        g0 = np.asarray(_Im.fromarray(g0).filter(_If.GaussianBlur(1.1)), dtype=np.uint8)
        g_arr = np.empty((alto, ancho, 4), dtype=np.uint8)
        g_arr[..., 0] = g0; g_arr[..., 1] = g0; g_arr[..., 2] = g0; g_arr[..., 3] = 255
        grano = (cairo.ImageSurface.create_for_data(memoryview(g_arr), cairo.FORMAT_ARGB32, ancho, alto, ancho * 4), g_arr)

    def dibujar(f):
        t = f / fps
        ctx = cairo.Context(surf)
        ctx.set_antialias(cairo.ANTIALIAS_BEST)
        ctx.set_source_rgb(0.02, 0.01, 0.03)
        ctx.paint()
        if tipo == "escena":
            z, cx, cy = camara(t)
            # fondo con paralaje: se acerca y se mueve un poco menos que los personajes
            zb = 1 + (z - 1) * PARALAJE
            vwb, vhb = ancho / (S * zb), alto / (S * zb)
            cxb = min(max(960 + (cx - 960) * PARALAJE, vwb / 2), 1920 - vwb / 2)
            cyb = min(max(540 + (cy - 540) * PARALAJE, vhb / 2), 1080 - vhb / 2)
            ctx.save()
            ctx.translate(ancho / 2, alto / 2)
            ctx.scale(S * zb, S * zb)
            ctx.translate(-cxb, -cyb)
            ctx.scale(1 / o, 1 / o)
            ctx.set_source_surface(fondo, 0, 0)
            ctx.get_source().set_filter(cairo.FILTER_GOOD)
            ctx.paint()
            ctx.restore()
            destino_ctx = ctx
            if papel:
                cc = cairo.Context(capa)
                cc.set_operator(cairo.OPERATOR_CLEAR)
                cc.paint()
                cc.set_operator(cairo.OPERATOR_OVER)
                cc.set_antialias(cairo.ANTIALIAS_BEST)
                ctx = cc
            ctx.save()
            ctx.translate(ancho / 2, alto / 2)
            ctx.scale(S * z, S * z)
            ctx.translate(-cx, -cy)
            for c in sorted(chars, key=lambda q: q["escala"] * 0 + q["x"]):
                dx, bob = desplazamiento(c, t)
                pose = c["pose"]
                for (tp, pn) in c.get("poses", []):
                    if tp <= t:
                        pose = pn
                h = float(habla_f[c["id"]][f])
                hablando = quien_habla[f] == c["id"]
                st = dict(expr=expresion(c, t), boca=float(env[f]) if hablando else 0.0,
                          parpadeo=parpadeo(c, t), resp=math.sin(2 * math.pi * t / 3.7 + c["fase"]),
                          mira=c["mira"], habla=h, papel=papel, lado=c["lado"], pose=pose,
                          osc=math.sin(2 * math.pi * 1.35 * t + c["fase"]) * h, t=t,
                          cabeza=0.022 * math.sin(2 * math.pi * t / 4.6 + c["fase"]) + 0.018 * h * math.sin(2 * math.pi * 0.8 * t))
                Pn.dibujar(ctx, c["ficha"], c["x"] + dx, 1000 - bob, c["escala"], st, luz_pers)
            ctx.restore()
            if papel:
                ctx = destino_ctx
                capa.flush()
                # solo se compone dentro de la caja que ocupan los personajes
                filas = np.flatnonzero(capa_a[::4].any(1))
                cols = np.flatnonzero(capa_a[:, ::4].any(0))
                ctx.save()
                if len(filas) and len(cols):
                    mg = 40 * S * z ** 0.5
                    y0, y1 = filas[0] * 4 - mg, filas[-1] * 4 + 4 + mg
                    x0, x1 = cols[0] * 4 - mg, cols[-1] * 4 + 4 + mg
                    ctx.rectangle(x0, y0, x1 - x0, y1 - y0)
                    ctx.clip()
                # sombra de recorte de papel pegado encima del fondo
                ctx.set_source_rgba(0.04, 0.02, 0.05, 0.38)
                ctx.mask_surface(capa, round(9 * S * z ** 0.5), round(12 * S * z ** 0.5))
                # borde blanco de papel recortado
                r_ = 4.5 * S * z ** 0.6
                ctx.set_source_rgb(0.97, 0.95, 0.90)
                for k in range(8):
                    ang = k * math.pi / 4
                    ctx.mask_surface(capa, round(r_ * math.cos(ang)), round(r_ * math.sin(ang)))
                ctx.set_source_surface(capa, 0, 0)
                ctx.paint()
                ctx.restore()
            viñeta(ctx, 0.62 if flash else 0.42)
            if papel:
                # textura de papel fija (si temblara, el vídeo pesaría muchísimo más)
                ts, _, m = tex
                ox, oy = 0, 0
                ctx.save()
                ctx.set_operator(cairo.OPERATOR_MULTIPLY)
                ctx.set_source_surface(ts, -m + ox, -m + oy)
                ctx.paint()
                ctx.restore()
        surf.flush()
        if tipo == "capitulo":
            a = min(suave(t / 0.7), suave((dur - t) / 0.7))
            T.mezclar(buf, (tarjeta[0], tarjeta[1], 0, 0), a)
        if flash:
            cf = cairo.Context(surf)
            cf.set_operator(cairo.OPERATOR_HSL_SATURATION)
            cf.set_source_rgb(0.5, 0.5, 0.5)
            cf.paint()
            cf.set_operator(cairo.OPERATOR_OVERLAY)
            cf.set_source_surface(grano[0], 0, 0)
            cf.paint_with_alpha(0.35)
            surf.flush()
        # subtítulos
        for l in lineas:
            for (ta, tb, txt) in l["subs"]:
                if ta <= t < tb:
                    T.mezclar(buf, subs.imagen(txt), min(1.0, (t - ta) / 0.08))
        # fundidos
        fade = 1.0
        if tipo == "escena" and sc.get("transicion") == "fundido":
            fade = min(suave(t / 0.5), suave((dur - t) / 0.5))
        elif tipo == "escena" and sc.get("transicion") == "negro_final":
            fade = suave((dur - t) / 0.6)
        if fade < 0.999:
            buf[..., :3] = (buf[..., :3].astype(np.uint16) * int(fade * 256) >> 8).astype(np.uint8)
        return buf

    if solo_t is not None:
        f = min(nfr - 1, max(0, int(solo_t * fps)))
        dibujar(f)
        return bytes(buf)

    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", "%dx%d" % (ancho, alto),
           "-r", str(fps), "-i", "-", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
           "-pix_fmt", "yuv420p", "-threads", "2", destino]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(nfr):
        dibujar(f)
        p.stdin.write(buf.data)
    p.stdin.close()
    if p.wait() != 0:
        raise RuntimeError("ffmpeg falló en la escena %d" % (sc["idx"] + 1))
    return destino


def _trabajo(t):
    t0 = time.time()
    r = render_escena(t)
    return t[0]["idx"], t[0]["frames"], time.time() - t0, r


# ============================================================ principal

def main():
    ap = argparse.ArgumentParser(description="Renderiza un drama en recortes 2D a partir de un fichero de escenas.")
    ap.add_argument("escenas", help="fichero JSON de escenas")
    ap.add_argument("-o", "--salida", default="video.mp4")
    ap.add_argument("--formato", choices=["16:9", "9:16"], help="fuerza el formato (por defecto el del JSON, 16:9)")
    ap.add_argument("--escala", type=float, default=1.0, help="0.5 para pruebas rápidas a media resolución")
    ap.add_argument("--fps", type=int, default=FPS)
    ap.add_argument("--jobs", type=int, default=0, help="procesos en paralelo (por defecto, los núcleos que haya)")
    ap.add_argument("--motor", choices=["kokoro", "edge", "piper"], help="motor de voz (por defecto kokoro)")
    ap.add_argument("--voz", help="voz de Kokoro para todos (por defecto am_michael; p. ej. am_fenrir, am_onyx)")
    ap.add_argument("--velocidad", type=float, default=1.0, help="velocidad de Kokoro (1.0 por defecto)")
    ap.add_argument("--estricto", action="store_true", help="si falla la voz, aborta en vez de seguir en silencio")
    ap.add_argument("--sin-voz", action="store_true", help="no genera voz; duraciones estimadas y audio en silencio")
    ap.add_argument("--whisper", action="store_true", help="con audio propio, usa faster-whisper para afinar los subtítulos")
    ap.add_argument("--cache", help="carpeta para la caché de voces")
    ap.add_argument("--escenas-solo", help="renderiza solo estas escenas, p. ej. 2,3 (empiezan en 1)")
    ap.add_argument("--foto", help="en lugar de vídeo, guarda un fotograma: ESCENA:SEGUNDOS (p. ej. 1:5.5)")
    ap.add_argument("--foto-salida", default="fotograma.png")
    ap.add_argument("--sin-papel", action="store_true", help="quita el borde de recorte, la sombra, el paralaje y la textura de papel")
    ap.add_argument("--conservar", action="store_true", help="no borra la carpeta temporal")
    args = ap.parse_args()

    t_ini = time.time()
    try:
        cfg = validar(cargar(args.escenas))
    except ErrorGuion as e:
        print("Error en el guion: %s" % e)
        sys.exit(2)
    cfg["_fps"] = args.fps
    cfg["_motor"] = {"edge-tts": "edge"}.get(args.motor or cfg["voz"].get("motor", "kokoro"), args.motor or cfg["voz"].get("motor", "kokoro"))
    cfg["_voz"] = args.voz or cfg["voz"].get("voz", "am_michael")
    cfg["_velocidad"] = args.velocidad if args.velocidad != 1.0 else float(cfg["voz"].get("velocidad", 1.0))
    formato = args.formato or cfg.get("formato", "16:9")
    alto = 1080 if formato == "16:9" else 1920
    ancho = 1920 if formato == "16:9" else 1080
    ancho, alto = int(ancho * args.escala) // 2 * 2, int(alto * args.escala) // 2 * 2

    tmp = tempfile.mkdtemp(prefix="recortes_")
    try:
        print("«%s» · %s · %dx%d · %d fps" % (cfg["titulo"], formato, ancho, alto, args.fps))
        escenas, motor = preparar(cfg, args, tmp)
        papel = not args.sin_papel and cfg.get("papel", True) is not False
        for s in escenas:
            s["papel"] = papel
        total = sum(s["dur"] for s in escenas)
        print("Duración total: %d:%02d (%d escenas) · voz: %s" % (total // 60, total % 60, len(escenas),
              {"kokoro": "Kokoro", "edge": "edge-tts", "piper": "piper", "usuario": "audio propio", "ninguna": "silencio"}.get(motor, motor)))
        for s in escenas:
            if s["tipo"] == "escena" and s["dur"] > 16:
                print("  Consejo: la escena %d dura %.1f s; mejor partirla para cambiar de plano cada 5-10 s." % (s["idx"] + 1, s["dur"]))
        if total < 8 * 60 and len(escenas) > 25:
            print("  Nota: el vídeo largo funciona mejor entre 8 y 12 minutos.")

        if args.foto:
            e, seg = args.foto.split(":")
            sc = escenas[int(e) - 1]
            datos = render_escena((sc, cfg["personajes"], ancho, alto, args.fps, None, float(seg)))
            from PIL import Image
            arr = np.frombuffer(datos, dtype=np.uint8).reshape(alto, ancho, 4)[..., [2, 1, 0]]
            Image.fromarray(arr).save(args.foto_salida)
            print("Fotograma guardado en %s" % args.foto_salida)
            return

        seleccion = None
        if args.escenas_solo:
            seleccion = {int(x) - 1 for x in args.escenas_solo.split(",")}
        trabajos = []
        for s in escenas:
            if seleccion is not None and s["idx"] not in seleccion:
                continue
            trabajos.append((s, cfg["personajes"], ancho, alto, args.fps, os.path.join(tmp, "seg_%03d.mp4" % s["idx"]), None))
        njobs = args.jobs or min(os.cpu_count() or 2, len(trabajos))
        print("Renderizando %d escenas con %d procesos…" % (len(trabajos), njobs), flush=True)
        # las más largas primero para repartir mejor la carga
        orden = sorted(trabajos, key=lambda x: -x[0]["frames"])
        hechas = 0
        with mp.get_context("spawn" if sys.platform == "darwin" else "fork").Pool(njobs) as pool:
            for idx, nfr, seg, _ in pool.imap_unordered(_trabajo, orden):
                hechas += 1
                print("  escena %d lista (%d/%d, %.1f s de vídeo en %.1f s)" % (idx + 1, hechas, len(trabajos), nfr / args.fps, seg), flush=True)

        # unir vídeo y audio
        lista = os.path.join(tmp, "lista.txt")
        with open(lista, "w") as f:
            for s in escenas:
                if seleccion is None or s["idx"] in seleccion:
                    f.write("file '%s'\n" % os.path.join(tmp, "seg_%03d.mp4" % s["idx"]))
        wav_total = os.path.join(tmp, "audio_total.wav")
        with wave.open(wav_total, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(V.SR)
            for s in escenas:
                if seleccion is None or s["idx"] in seleccion:
                    with wave.open(s["wav"], "rb") as r:
                        w.writeframes(r.readframes(r.getnframes()))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lista, "-i", wav_total,
                        "-c:v", "copy", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-shortest", "-movflags", "+faststart",
                        args.salida], check=True)
        print("Listo: %s (%.0f s en total)" % (args.salida, time.time() - t_ini))
    finally:
        if args.conservar:
            print("Temporales en %s" % tmp)
        else:
            shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
