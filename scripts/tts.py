"""Narração de uma parte: python3 scripts/tts.py videos/dassler/p2/tts [--first 4.2] [--speed 1.08] [--gap 0.45]
Lê lines.txt (uma frase por linha, números escritos por extenso), gera lN.wav com Piper
(voz thorsten-low, length-scale 1.08) e monta voice_timed.wav.
Se timing.json já existe, usa os mesmos inícios (assim o vídeo continua sincronizado);
se não, cria: pausa de 0,45 s entre frases (0,7–0,9 s nas viradas de assunto: ajuste à mão)."""
import json, os, subprocess, sys, wave
import numpy as np
d = sys.argv[1]
opt = lambda k, v: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else v
speed, gap = opt('--speed', 1.08), opt('--gap', 0.45)   # length-scale (menor = mais rápido) e pausa entre frases
first = float(sys.argv[sys.argv.index('--first') + 1]) if '--first' in sys.argv else 0.6
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(root, '.voices/de-thorsten-low/de-thorsten-low.onnx')
lines = [l.strip() for l in open(os.path.join(d, 'lines.txt'), encoding='utf-8') if l.strip()]
clips = []
for i, l in enumerate(lines, 1):
    f = os.path.join(d, f'l{i}.wav')
    if not os.path.exists(f):
        subprocess.run([sys.executable, '-m', 'piper', '-m', M, '--length-scale', str(speed), '-f', f], input=l.encode(), check=True)
    with wave.open(f) as w: sr = w.getframerate(); clips.append(np.frombuffer(w.readframes(w.getnframes()), np.int16))
tf = os.path.join(d, 'timing.json')
if os.path.exists(tf):
    T = json.load(open(tf)); starts, total = T['starts'], T['total']
else:
    starts, t = [], first
    for c in clips: starts.append(round(t, 3)); t += len(c) / sr + gap
    total = round(t - gap + 1.0, 1)
    json.dump({'starts': starts, 'durs': [round(len(c) / sr, 3) for c in clips], 'total': total}, open(tf, 'w'))
out = np.zeros(int(total * sr), np.int16)
for s, c in zip(starts, clips):
    a = int(s * sr); out[a:a + len(c)] = c[:len(out) - a]
with wave.open(os.path.join(d, 'voice_timed.wav'), 'w') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out.tobytes())
print('voice_timed.wav', total, 's')
