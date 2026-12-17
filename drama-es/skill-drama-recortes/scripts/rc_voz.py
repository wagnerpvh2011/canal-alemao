# Daniel · @danielg_49
# Voz: edge-tts (con red), piper (sin red), audio del usuario o silencio con duraciones estimadas.
import asyncio
import hashlib
import json
import os
import shutil
import subprocess

import numpy as np

SR = 44100
PALABRAS_POR_SEGUNDO = 2.5

# Ajuste de ritmo y tono por emoción para edge-tts
AJUSTE_EMOCION = {
    "neutra": ("+0%", "+0Hz"),
    "triste": ("-10%", "-6Hz"),
    "llorando": ("-14%", "-4Hz"),
    "enfadado": ("+8%", "+3Hz"),
    "sorpresa": ("+4%", "+8Hz"),
    "miedo": ("+6%", "+5Hz"),
    "feliz": ("+4%", "+4Hz"),
    "preocupado": ("-4%", "+0Hz"),
    "serio": ("-6%", "-3Hz"),
}


def palabras_de(texto):
    return [w for w in texto.split() if w.strip()]


def estimar_duracion(texto):
    n = len(palabras_de(texto))
    comas = sum(texto.count(c) for c in ",;:") + 2 * sum(texto.count(c) for c in ".?!…")
    return max(0.8, n / PALABRAS_POR_SEGUNDO + 0.12 * comas)


def decodificar(ruta):
    """Devuelve audio mono int16 a 44,1 kHz."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", ruta, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                       capture_output=True)
    if r.returncode != 0:
        raise RuntimeError("ffmpeg no pudo leer el audio %s: %s" % (ruta, r.stderr.decode(errors="ignore")[:200]))
    return np.frombuffer(r.stdout, dtype=np.int16)


def repartir_tiempos(palabras, inicios_ref, dur):
    """Asigna un inicio a cada palabra del guion a partir de marcas de referencia (WordBoundary o whisper)."""
    n = len(palabras)
    if n == 0:
        return []
    if not inicios_ref:
        pesos = [max(2, len(w)) + (6 if w[-1] in ",;:" else 0) + (12 if w[-1] in ".?!…" else 0) for w in palabras]
        tot = float(sum(pesos))
        t, out = 0.0, []
        for p in pesos:
            out.append(t)
            t += dur * p / tot
        return out
    m = len(inicios_ref)
    return [inicios_ref[min(m - 1, int(round(i * m / n)))] for i in range(n)]


# ------------------------------------------------------------------ edge-tts

async def _una(texto, voz, rate, pitch, ruta):
    import edge_tts
    palabras = []
    com = edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch, boundary="WordBoundary")
    with open(ruta, "wb") as f:
        async for ch in com.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                palabras.append(ch["offset"] / 1e7)
    return palabras


async def _todas(trabajos, simultaneas=4):
    sem = asyncio.Semaphore(simultaneas)
    res = {}

    async def uno(clave, args):
        async with sem:
            for intento in range(3):
                try:
                    res[clave] = await _una(*args)
                    return
                except Exception as e:  # sin red, voz no válida...
                    ultimo = e
                    await asyncio.sleep(1.5)
            res[clave] = ultimo

    await asyncio.gather(*[uno(k, a) for k, a in trabajos.items()])
    return res


def sintetizar_edge(lineas, cache):
    """lineas: lista de (clave, texto, voz, emocion). Devuelve {clave: (ruta_mp3, [inicios])} o lanza error."""
    os.makedirs(cache, exist_ok=True)
    salida, pendientes = {}, {}
    for clave, texto, voz, emo in lineas:
        rate, pitch = AJUSTE_EMOCION.get(emo, AJUSTE_EMOCION["neutra"])
        h = hashlib.sha1(("%s|%s|%s|%s" % (texto, voz, rate, pitch)).encode()).hexdigest()[:16]
        mp3, js = os.path.join(cache, h + ".mp3"), os.path.join(cache, h + ".json")
        if os.path.exists(mp3) and os.path.exists(js):
            salida[clave] = (mp3, json.load(open(js)))
        else:
            pendientes[clave] = (texto, voz, rate, pitch, mp3)
    if pendientes:
        print("  Generando %d líneas de voz con edge-tts…" % len(pendientes), flush=True)
        res = asyncio.run(_todas(pendientes))
        for clave, r in res.items():
            if isinstance(r, Exception):
                raise RuntimeError("edge-tts falló (¿hay internet?): %s" % r)
            mp3 = pendientes[clave][4]
            if os.path.getsize(mp3) < 500:
                raise RuntimeError("edge-tts devolvió un audio vacío para «%s»" % pendientes[clave][0][:40])
            json.dump(r, open(mp3[:-4] + ".json", "w"))
            salida[clave] = (mp3, r)
    return salida


def sintetizar_piper(lineas, cache, modelo):
    os.makedirs(cache, exist_ok=True)
    exe = shutil.which("piper")
    if not exe or not modelo or not os.path.exists(modelo):
        raise RuntimeError("piper necesita el ejecutable y un modelo .onnx (campo voz.modelo_piper)")
    salida = {}
    for clave, texto, voz, emo in lineas:
        h = hashlib.sha1(("%s|%s" % (texto, modelo)).encode()).hexdigest()[:16]
        wav = os.path.join(cache, h + ".wav")
        if not os.path.exists(wav):
            subprocess.run([exe, "--model", modelo, "--output_file", wav], input=texto.encode(), check=True,
                           capture_output=True)
        salida[clave] = (wav, [])
    return salida


# ------------------------------------------------------------------ kokoro (motor por defecto)

def _python_kokoro():
    """Intérprete que tiene kokoro_onnx: el actual, RC_KOKORO_PYTHON o venvs conocidos."""
    import sys
    cands = [sys.executable, os.environ.get("RC_KOKORO_PYTHON"),
             os.path.expanduser("~/.venv-kokoro/bin/python")]
    for c in cands:
        if c and os.path.exists(c):
            r = subprocess.run([c, "-c", "import kokoro_onnx, soundfile"], capture_output=True)
            if r.returncode == 0:
                return c
    return None


def sintetizar_kokoro(lineas, cache, velocidad=1.0):
    """lineas: (clave, texto, voz, emocion). Devuelve {clave: (ruta_wav, [])}. Marcas vacías: se estiman."""
    os.makedirs(cache, exist_ok=True)
    salida, tareas = {}, []
    for clave, texto, voz, _emo in lineas:
        h = hashlib.sha1(("k|%s|%s|%s" % (texto, voz, velocidad)).encode()).hexdigest()[:16]
        wav = os.path.join(cache, h + ".wav")
        salida[clave] = (wav, [])
        if not os.path.exists(wav):
            tareas.append({"texto": texto, "voz": voz, "velocidad": velocidad, "salida": wav})
    if tareas:
        py = _python_kokoro()
        if not py:
            raise RuntimeError("falta kokoro-onnx. Instálalo con: pip install --break-system-packages kokoro-onnx soundfile "
                               "(o apunta RC_KOKORO_PYTHON a un Python que lo tenga)")
        print("  Generando %d líneas de voz con Kokoro…" % len(tareas), flush=True)
        js = os.path.join(cache, "_tareas.json")
        json.dump(tareas, open(js, "w"))
        r = subprocess.run([py, os.path.join(os.path.dirname(os.path.abspath(__file__)), "voz_kokoro.py"), js])
        if r.returncode != 0:
            raise RuntimeError("voz_kokoro.py terminó con error (mira el mensaje de arriba)")
    return salida


# ------------------------------------------------------------------ whisper (opcional)

def tiempos_whisper(ruta_audio, idioma="en"):
    """Inicios de palabra con faster-whisper. Devuelve [] si no está instalado."""
    try:
        from faster_whisper import WhisperModel
    except Exception:
        return []
    try:
        modelo = WhisperModel(os.environ.get("RC_WHISPER", "small"), device="cpu", compute_type="int8")
        segs, _ = modelo.transcribe(ruta_audio, language=idioma, word_timestamps=True)
        return [w.start for s in segs for w in (s.words or [])]
    except Exception as e:
        print("  Aviso: faster-whisper falló (%s); reparto subtítulos por longitud de palabra." % e)
        return []


# ------------------------------------------------------------------ utilidades de audio de usuario

def rango_con_voz(x, umbral=0.02):
    """Primer y último instante (s) con voz audible."""
    if len(x) == 0:
        return 0.0, 0.0
    paso = SR // 100
    n = len(x) // paso
    e = np.sqrt((x[:n * paso].astype(np.float32).reshape(n, paso) ** 2).mean(axis=1)) / 32768.0
    idx = np.where(e > max(umbral * 0.5, e.max() * 0.06))[0]
    if len(idx) == 0:
        return 0.0, len(x) / SR
    return idx[0] / 100.0, (idx[-1] + 1) / 100.0


def cortar_por_silencios(x, pesos):
    """Reparte un audio largo en trozos proporcionales a pesos, ajustando cada corte al silencio más cercano."""
    ini, fin = rango_con_voz(x)
    tot = float(sum(pesos))
    paso = SR // 50
    n = len(x) // paso
    e = np.sqrt((x[:n * paso].astype(np.float32).reshape(n, paso) ** 2).mean(axis=1))
    k = 15
    suave = np.convolve(e, np.ones(k) / k, mode="same")
    cortes, acum = [0.0], 0.0
    for p in pesos[:-1]:
        acum += p
        t = ini + (fin - ini) * acum / tot
        a, b = int(max(0, (t - 2.0) * 50)), int(min(n - 1, (t + 2.0) * 50))
        if b > a:
            t = (a + int(np.argmin(suave[a:b]))) / 50.0
        cortes.append(max(cortes[-1], t))
    cortes.append(len(x) / SR)
    return [(cortes[i], cortes[i + 1]) for i in range(len(pesos))]
