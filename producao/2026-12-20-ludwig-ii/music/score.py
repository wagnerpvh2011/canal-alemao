# Trilha original do Short Ludwig II. (sintetizada aqui). Ré menor, valsa lenta de caixa de música + pulsação.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def kick(t, g=1.0):
    d = 0.35; tt = np.arange(int(SR * d)) / SR
    f = 50 + 90 * np.exp(-tt * 30)
    place(mus, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.9 * g)
def snare(t, g=1.0):
    d = 0.2; tt = np.arange(int(SR * d)) / SR
    place(mus, t, (bandpass(noise(d), 1500, 7000) * 0.5 + np.sin(2 * np.pi * 190 * tt) * 0.3) * np.exp(-tt * 22) * g)
def hat(t, p):
    d = 0.05; tt = np.arange(int(SR * d)) / SR
    place(mus, t, bandpass(noise(d), 7000, 15000) * np.exp(-tt * 80) * 0.18, p)
def bass(t, n, d=0.45, g=0.5):
    tt = np.arange(int(SR * d)) / SR; f = note_hz(n)
    y = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(2 * np.pi * 2 * f * tt)) * np.minimum(1, tt / 0.01) * np.exp(-tt * 3)
    place(mus, t, y * g)
def boom(buf, t, g=1.0):
    d = 2.2; tt = np.arange(int(SR * d)) / SR
    f = 38 + 60 * np.exp(-tt * 6)
    place(buf, t, (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.2) + bandpass(noise(d), 40, 900) * np.exp(-tt * 5) * 0.5) * g)
def riser(t0, t1, g=0.3):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR; k = tt / (t1 - t0)
    place(sfx, t0, bandpass(noise(t1 - t0), 600, 9000) * k ** 2.5 * g)
def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR
    env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def scratch(t):
    d = 0.45; tt = np.arange(int(SR * d)) / SR
    f = 300 + 900 * np.abs(np.sin(2 * np.pi * 3.3 * tt))
    place(sfx, t, np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 3) * 0.12 + bandpass(noise(d), 1000, 6000) * 0.15 * np.exp(-tt * 4))
def tape_rewind(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    f = 1800 - 900 * tt / (t1 - t0)
    place(sfx, t0, (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.05 + bandpass(noise(t1 - t0), 2000, 8000) * 0.12) * (1 - 0.3 * np.sin(2 * np.pi * 14 * tt)))
def ding(t, n, g=0.12):
    place(mus, t, piano(note_hz(n), 1.6, g))

# cortes (s): 0 castelo | 2.69 lago | 6.65 Ludwig | 10.26 guerra | 11.92 ópera | 14.04 BEZAHLT(+1.0) | 16.79 trenó | 20.63 constrói
# 21.7/22.94/23.85 castelos | 26.29 dinheiro | 30.14 laudo (carimbo +1.9) | 33.94 NIE UNTERSUCHT (+0.15) | 35.92 Berg | 38.42 passeio
# 42.33 MOMENTO PARADO | 45.11 perguntas | 47.62 UNGEKLÄRT (+0.6) | 49.31 portão | 51.82 hoje | 54.51 citação | 56.73 RÄTSEL (+0.35)
def waltz(t0, t1, chs, vel=0.1, mel=None, mv=0.09):
    bar = 1.5; k = 0; t = t0
    while t < t1 - 0.2:
        c = chs[k % len(chs)]
        place(mus, t, piano(note_hz(c[0]), 1.4, vel * 1.3))
        for j in (1, 2): chord(t + j * 0.5, c[1:], 0.45, vel * 0.7)
        if mel: ding(t, mel[k % len(mel)], mv)
        t += bar; k += 1
# 1) abertura misteriosa: caixa de música (0 .. 6.5)
waltz(0.0, 6.5, [['D2', 'F3', 'A3'], ['Bb1', 'F3', 'Bb3'], ['A1', 'E3', 'A3'], ['D2', 'F3', 'A3']], 0.08, ['A5', 'F5', 'E5', 'D5'], 0.08)
boom(mus, 2.69, 0.6)
# 2) vida de rei: valsa com pulsação (6.65 .. 26.2), cresce
waltz(6.65, 26.2, [['D2', 'F3', 'A3'], ['G1', 'G3', 'Bb3'], ['C2', 'E3', 'G3'], ['F1', 'F3', 'A3'], ['Bb1', 'D3', 'F3'], ['A1', 'C#3', 'E3']], 0.1,
      ['D5', 'F5', 'E5', 'C5', 'D5', 'A4', 'F5', 'A5', 'G5', 'E5', 'F5', 'E5'], 0.085)
t = 6.65
while t < 26.2:
    kick(t, 0.5); hat(t + 0.5, 0.3); hat(t + 1.0, -0.3)
    if t > 16.7: snare(t + 1.0, 0.4)
    t += 1.5
boom(mus, 21.7, 0.4); boom(mus, 22.94, 0.35); boom(mus, 23.85, 0.45)
# 3) dinheiro / laudo: tensão, pulsação grave (26.29 .. 38.3)
t = 26.29; i = 0
while t < 38.3:
    kick(t, 0.6); bass(t, ['D2', 'D2', 'Eb2', 'D2'][(i // 4) % 4], 0.4, 0.45)
    if i % 2: hat(t, 0.2)
    t += 0.5; i += 1
chord(26.29, ['D2', 'A2', 'D3', 'F3'], 3.5, 0.14); chord(30.14, ['D2', 'Ab2', 'D3', 'F3'], 3.5, 0.15)
chord(33.94, ['C#2', 'G2', 'C#3', 'E3'], 2.0, 0.16); chord(35.92, ['D2', 'A2', 'D3', 'F3'], 2.4, 0.14)
boom(mus, 32.04, 0.7); boom(mus, 34.09, 0.6)
# 4) passeio: só piano grave e lento (38.42 .. 42.3)
for k, n in enumerate(['D3', 'A2', 'F2', 'E2', 'D2']): ding(38.42 + k * 0.8, n, 0.1)
# 5) momento parado (42.33 .. 45.1): quase nada, um acorde baixo
chord(42.45, ['D1', 'A1', 'D2'], 2.6, 0.12)
# 6) perguntas e ungeklärt: batidas
for x in (45.16, 45.86, 46.56): boom(mus, x, 0.35)
chord(48.22, ['D1', 'Ab1', 'D2', 'F3'], 1.3, 0.25); boom(mus, 48.22, 0.8)
# 7) portão abre / hoje: a valsa volta, maior (49.31 .. 54.4)
waltz(49.31, 54.4, [['F2', 'A3', 'C4'], ['Bb1', 'D3', 'F3'], ['C2', 'E3', 'G3'], ['F2', 'A3', 'C4']], 0.11, ['C5', 'F5', 'A5', 'G5'], 0.09)
# 8) final: caixa de música (eco da abertura) + carimbo
waltz(54.51, 58.6, [['D2', 'F3', 'A3'], ['Bb1', 'F3', 'Bb3'], ['D2', 'F3', 'A3']], 0.08, ['A5', 'F5', 'D5'], 0.08)
boom(mus, 57.08, 0.9); chord(57.08, ['D1', 'A1', 'D2', 'F3', 'A3', 'D4'], 2.0, 0.22)
write('music.wav', reverb(mus, 1.6, 0.25, 1))

# --- sfx: poucos e baixos ---
stamp(15.04); stamp(32.04); stamp(34.09); stamp(48.22); stamp(57.08)
whoosh(16.79, 0.3); whoosh(35.92, 0.3)
for x in (45.16, 45.86, 46.56): pop(x)
write('sfx.wav', reverb(sfx, 0.7, 0.2, 2))
