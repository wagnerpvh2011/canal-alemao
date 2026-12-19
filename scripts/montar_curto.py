"""Monta o vídeo final com transições curtas (como na referência).
Corta de cada parte o começo do cartão de capítulo (fica ~1,7 s) e o "rabo" depois da última frase (fica 0,8 s).
Na Parte 1 corta o cartão do título longo e o início do cartão Kapitel I.
Uso: python3 scripts/montar_curto.py  (lê videos/dassler/dassler_v2_parteN.mp4, grava dassler_completo_v2.mp4)"""
import json, subprocess, sys
D = 'videos/dassler'
def last_end(tts, off=0.0):
    T = json.load(open(tts + '/timing.json')); return off + T['starts'][-1] + T['durs'][-1]
CARD = 2.35          # cut from the start of each chapter card (card is 4.08 s; keeps ~1.7 s)
TAIL = 0.8
segs = [  # (file, [(start, end), ...])
  ('dassler_v2_parte1.mp4', [(0.0, 27.0), (28.0 + CARD, last_end(D + '/v2/p1/tts', 28.0) + TAIL)]),
  ('dassler_v2_parte2.mp4', [(CARD, last_end(D + '/v2/p2/tts') + TAIL)]),
  ('dassler_v2_parte3.mp4', [(CARD, last_end(D + '/v2/p3/tts') + TAIL)]),
  ('dassler_v2_parte4.mp4', [(CARD, last_end(D + '/v2/p4/tts') + TAIL)]),
  ('dassler_v2_parte5.mp4', [(CARD, last_end(D + '/v2/p5/tts') + TAIL)]),
  ('dassler_v2_parte6.mp4', [(CARD, 72.8)]),
]
inputs, fc, n = [], [], 0
for i, (f, rs) in enumerate(segs):
    inputs += ['-i', f'{D}/{f}']
    for a, b in rs:
        fc.append(f'[{i}:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{n}];[{i}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={b - a - 0.08:.3f}:d=0.08[a{n}]')
        n += 1
fc.append(''.join(f'[v{k}][a{k}]' for k in range(n)) + f'concat=n={n}:v=1:a=1[v][a0];[a0]loudnorm=I=-14:TP=-1.5:LRA=9[a]')
out = sys.argv[1] if len(sys.argv) > 1 else f'{D}/dassler_completo_v2.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
print('ok:', out)
