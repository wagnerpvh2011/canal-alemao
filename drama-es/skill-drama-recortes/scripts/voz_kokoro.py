#!/usr/bin/env python3
# Daniel · @danielg_49
"""Genera voz con Kokoro (kokoro-onnx). Se puede usar suelto o lo llama render.py.

Suelto:   python3 voz_kokoro.py --texto "Hello there." --salida hola.wav [--voz am_michael]
Por lotes: python3 voz_kokoro.py tareas.json   (lista de {texto, voz, velocidad, salida})
Necesita: pip install kokoro-onnx soundfile, y los modelos (scripts/descargar_kokoro.sh).
"""
import argparse
import json
import os
import sys

VOZ_DEFECTO = "am_michael"
# idioma según la primera letra de la voz Kokoro (a=EE.UU., b=británico, e=español)
IDIOMAS = {"a": "en-us", "b": "en-gb", "e": "es"}
NOMBRES = ("kokoro-v1.0.onnx", "voices-v1.0.bin")


def carpetas_modelo():
    aqui = os.path.dirname(os.path.abspath(__file__))
    c = [os.environ.get("KOKORO_DIR"), os.path.join(aqui, "..", "modelos"),
         os.path.expanduser("~/.cache/kokoro")]
    return [d for d in c if d]


def buscar_modelo():
    for d in carpetas_modelo():
        a, b = os.path.join(d, NOMBRES[0]), os.path.join(d, NOMBRES[1])
        if os.path.exists(a) and os.path.exists(b):
            return a, b
    aqui = os.path.dirname(os.path.abspath(__file__))
    sys.exit("No encuentro el modelo de Kokoro. Descárgalo con:\n  bash %s/descargar_kokoro.sh\n"
             "(se guarda en ~/.cache/kokoro; también vale la variable KOKORO_DIR)." % aqui)


def recortar(audio, sr, margen=0.06, umbral=0.01):
    import numpy as np
    idx = np.where(np.abs(audio) > umbral)[0]
    if len(idx) == 0:
        return audio
    a = max(0, idx[0] - int(margen * sr))
    b = min(len(audio), idx[-1] + int(margen * sr))
    return audio[a:b]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("tareas", nargs="?")
    ap.add_argument("--texto")
    ap.add_argument("--salida", default="voz.wav")
    ap.add_argument("--voz", default=VOZ_DEFECTO)
    ap.add_argument("--velocidad", type=float, default=1.0)
    a = ap.parse_args()
    if a.tareas:
        tareas = json.load(open(a.tareas, encoding="utf-8"))
    elif a.texto:
        tareas = [{"texto": a.texto, "voz": a.voz, "velocidad": a.velocidad, "salida": a.salida}]
    else:
        ap.error("pasa un fichero de tareas o --texto")
    try:
        import numpy as np
        import soundfile as sf
        from kokoro_onnx import Kokoro
    except ImportError as e:
        sys.exit("Falta una librería (%s). Instala: pip install kokoro-onnx soundfile" % e)
    onnx, voces = buscar_modelo()
    k = Kokoro(onnx, voces)
    for i, t in enumerate(tareas, 1):
        audio, sr = k.create(t["texto"], voice=t.get("voz", VOZ_DEFECTO), speed=float(t.get("velocidad", 1.0)), lang=IDIOMAS.get(t.get("voz", VOZ_DEFECTO)[:1], "en-us"))
        audio = recortar(np.asarray(audio, dtype=np.float32), sr)
        audio = np.concatenate([audio, np.zeros(int(0.12 * sr), dtype=np.float32)])  # pausa corta al final
        sf.write(t["salida"], audio, sr)
        print("  voz %d/%d lista" % (i, len(tareas)), flush=True)


if __name__ == "__main__":
    main()
