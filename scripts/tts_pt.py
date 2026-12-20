"""Versão de REVISÃO em português (só para o usuário avaliar; o vídeo final continua em alemão).
Uso: python3 scripts/tts_pt.py videos/dassler/v3/p1/tts
Lê lines_pt.txt e o timing.json ALEMÃO (que manda nos cortes), gera cada frase com a voz Piper pt-br-edresson-low
e encaixa no espaço da frase alemã: se ficar mais longa que o espaço até a próxima frase, acelera (atempo, até 1,6x).
Saída: voice_pt.wav na mesma pasta."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
d = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(root, '.voices/pt-br/pt-br-edresson-low.onnx')
lines = [l.strip() for l in open(os.path.join(d, 'lines_pt.txt'), encoding='utf-8') if l.strip()]
T = json.load(open(os.path.join(d, 'timing.json'))); starts, total = T['starts'], T['total']
assert len(lines) == len(starts), (len(lines), len(starts))
SR = 22050
out = np.zeros(int(total * SR) + SR, np.float32)
tmp = tempfile.mkdtemp()
for i, (l, s) in enumerate(zip(lines, starts)):
    raw = os.path.join(tmp, f'p{i}.wav'); fit = os.path.join(tmp, f'f{i}.wav')
    subprocess.run([sys.executable, '-m', 'piper', '-m', M, '--length-scale', '0.92', '-f', raw], input=l.encode(), check=True, capture_output=True)
    with wave.open(raw) as w: n = w.getnframes(); sr = w.getframerate()
    dur = n / sr
    slot = (starts[i + 1] if i + 1 < len(starts) else total) - s - 0.08
    k = min(1.6, max(1.0, dur / max(0.3, slot)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'atempo={k:.3f}', '-ar', str(SR), '-ac', '1', fit], check=True)
    with wave.open(fit) as w: y = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)
    a = int(s * SR); out[a:a + len(y)] = y[:len(out) - a]
    if k > 1.0: print(f'frase {i + 1}: acelerada {k:.2f}x')
out = out[:int(total * SR)]
with wave.open(os.path.join(d, 'voice_pt.wav'), 'w') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(out, -32768, 32767).astype(np.int16).tobytes())
print('voice_pt.wav', total, 's')
