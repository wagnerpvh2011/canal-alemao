# Original score for Kapitel II (new style), written here.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def kick(t, g=1.0):
    d = 0.35; tt = np.arange(int(SR * d)) / SR; f = 50 + 90 * np.exp(-tt * 30)
    place(mus, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.8 * g)
def hat(t, p, g=1.0):
    d = 0.05; tt = np.arange(int(SR * d)) / SR
    place(mus, t, bandpass(noise(d), 7000, 15000) * np.exp(-tt * 80) * 0.14 * g, p)
def boom(buf, t, g=1.0):
    d = 2.2; tt = np.arange(int(SR * d)) / SR; f = 38 + 60 * np.exp(-tt * 6)
    place(buf, t, (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.2) + bandpass(noise(d), 40, 900) * np.exp(-tt * 5) * 0.5) * g)
def arp(t0, t1, prog, step, vel, kickg=0.0):
    t = t0; i = 0
    while t < t1:
        ch = prog[int((t - t0) // (step * 8)) % len(prog)]
        if i % 8 == 0: place(mus, t, piano(note_hz(ch[0]), step * 8, vel * 1.1))
        place(mus, t, piano(note_hz(ch[1 + (0, 1, 2, 1)[i % 4]]), step * 2.2, vel))
        if kickg and i % 4 == 0: kick(t, kickg)
        if kickg and i % 2 == 1: hat(t, (-0.4, 0.4)[i % 4 == 1], 0.8)
        t += step; i += 1
chord(0.3, ['F1', 'C2', 'F2', 'A3'], 3.8, 0.28)
# the brothers' company: bright F major, driving
arp(4.1, 28.7, [['F1', 'A3', 'C4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4']], 0.25, 0.16, 0.6)
for k, n in enumerate(['C5', 'F5', 'A5', 'G5', 'F5', None, 'D5', 'F5', 'E5', 'C5', None, None] * 2):
    if n and 8.1 + k * 0.5 < 28.5: place(mus, 8.1 + k * 0.5, piano(note_hz(n), 1.0, 0.12))
# "Noch." — stop, sour low hit
boom(mus, 28.81, 0.9); chord(28.81, ['F1', 'B1', 'F2'], 1.2, 0.3)
# Käthe: tender
for k, ch in enumerate([['A2', 'E3', 'C#4'], ['F#2', 'C#3', 'A3'], ['D2', 'A2', 'F#3'], ['E2', 'B2', 'G#3']] * 2):
    if 29.95 + k * 1.15 < 38.8: chord(29.95 + k * 1.15, ch, 1.8, 0.14)
for k, n in enumerate(['E5', 'C#5', 'A4', 'B4', 'C#5', 'E5', 'F#5', 'E5']):
    place(mus, 30.2 + k * 1.05, piano(note_hz(n), 1.4, 0.1))
# Berlin: open fifths, call
for i, ch in enumerate([['C2', 'G2', 'C3', 'G3'], ['F1', 'C2', 'F2', 'C3']]): chord(38.9 + i * 2.0, ch, 2.4, 0.26)
for i, n in enumerate(['G4', 'C5', 'E5', 'G5']): place(mus, 39.1 + i * 0.35, piano(note_hz(n), 1.2, 0.18))
# dark times: sparse D minor
for i, ch in enumerate([['D1', 'A1', 'D2', 'F2'], ['Bb0', 'F1', 'Bb1', 'D2'], ['G1', 'D2', 'G2', 'Bb2'], ['A0', 'E1', 'A1', 'C#2']]):
    chord(42.95 + i * 1.9, ch, 2.6, 0.22)
# the track, Owens: G major build, faster, with drums
arp(50.5, 64.4, [['G1', 'B3', 'D4', 'G4'], ['E1', 'B3', 'E4', 'G4'], ['C2', 'C4', 'E4', 'G4'], ['D2', 'A3', 'D4', 'F#4']], 0.2, 0.17, 0.8)
# win + gold: C major triumphant
boom(mus, 64.43, 0.8); chord(64.43, ['C2', 'G2', 'C3', 'E4', 'G4', 'C5'], 2.0, 0.3)
for i, t in enumerate([65.67, 66.47, 67.27, 68.12]): place(mus, t, piano(note_hz(['C5', 'E5', 'G5', 'C6'][i]), 1.0, 0.2))
arp(69.8, 73.6, [['C2', 'G3', 'C4', 'E4'], ['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'G3', 'B3', 'D4']], 0.25, 0.16)
chord(73.4, ['C2', 'G2', 'C3', 'E4', 'G4'], 1.6, 0.22)
write('music.wav', reverb(mus, 2.0, 0.32, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
def coin(t):
    d = 0.35; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * 2900 * tt) + 0.6 * np.sin(2 * np.pi * 4300 * tt)) * np.exp(-tt * 14) * 0.14, 0.3)
def engine(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    y = bandpass(noise(t1 - t0), 60, 400) * (1 + 0.6 * np.sin(2 * np.pi * 26 * tt)); env = np.minimum(1, np.minimum(tt / 0.4, (t1 - t0 - tt) / 0.6))
    place(sfx, t0, y * env * 0.22, -0.2)
def crack(t):
    d = 0.5; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, bandpass(noise(d), 1500, 7000) * np.exp(-tt * 10) * 0.35)
for c in [4.08, 38.9, 64.43]: whoosh(c, 0)
for t in [4.6, 4.9]: knock(t)
t = 6.8
while t < 7.9: knock(t); t += 0.28
for i in range(7): coin(8.2 + i * 0.12)
stamp(10.95)
for t in [5.2, 15.9, 19.3, 20.2, 21.1, 26.8, 30.9, 35.0, 35.7, 39.2, 55.0, 62.8, 63.3]: pop(t)
for t in [9.27, 19.14, 31.68, 45.96]: page(t)
engine(23.0, 26.5); engine(57.6, 60.0)
crack(28.85)
applause(39.0, 42.6); applause(64.5, 68.9)
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
