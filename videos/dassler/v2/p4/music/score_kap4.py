# Original score for Kapitel IV (new style), written here.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def kick(t, g=1.0):
    d = 0.35; tt = np.arange(int(SR * d)) / SR; f = 50 + 90 * np.exp(-tt * 30)
    place(mus, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.8 * g)
def hat(t, p, g=1.0):
    d = 0.05; tt = np.arange(int(SR * d)) / SR; place(mus, t, bandpass(noise(d), 7000, 15000) * np.exp(-tt * 80) * 0.14 * g, p)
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
chord(0.3, ['E1', 'B1', 'E2', 'G3'], 3.8, 0.28)
boom(mus, 4.08, 0.9)
# the split: cold E minor, slow ticking pulse
for i, ch in enumerate([['E1', 'B1', 'E2', 'G2'], ['C1', 'G1', 'C2', 'E2'], ['A0', 'E1', 'A1', 'C2'], ['B0', 'F#1', 'B1', 'D#2']] * 2):
    if 4.2 + i * 2.0 < 18.0: chord(4.2 + i * 2.0, ch, 2.8, 0.22)
t = 6.1
while t < 18.0: kick(t, 0.35); t += 1.0
# Rudolf crosses the river, Ruda -> PUMA: driving minor, building
arp(18.1, 29.5, [['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'G3', 'B3', 'D4'], ['E1', 'G#3', 'B3', 'E4']], 0.22, 0.15, 0.6)
boom(mus, 29.6, 1.0); chord(29.6, ['A1', 'E2', 'A2', 'C3'], 1.4, 0.3)
# "Und du?" — hush, then adidas: bright major build
chord(31.1, ['C3', 'G3', 'E4'], 0.9, 0.14)
arp(31.97, 42.3, [['C2', 'G3', 'C4', 'E4'], ['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'G3', 'B3', 'D4']], 0.25, 0.15, 0.4)
boom(mus, 42.38, 0.9); chord(42.38, ['C2', 'G2', 'C3', 'E4', 'G4', 'C5'], 2.0, 0.3)
arp(43.4, 47.3, [['F1', 'A3', 'C4', 'F4'], ['G1', 'B3', 'D4', 'G4']], 0.25, 0.15, 0.5)
boom(mus, 47.43, 0.9)
for i, n in enumerate(['E5', 'G5', 'C6']): place(mus, 47.43 + i * 0.3, piano(note_hz(n), 1.6, 0.2))
chord(47.43, ['C2', 'G2', 'C3', 'E4', 'G4'], 3.4, 0.28)
write('music.wav', reverb(mus, 2.0, 0.3, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def slide(t, p):
    d = 0.5; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 300, 2000) * np.sin(np.pi * tt / d) * 0.18, p)
def step(t, p):
    d = 0.1; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 200, 1500) * np.exp(-tt * 50) * 0.22, p)
def scribble(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    place(sfx, t0, bandpass(noise(t1 - t0), 2000, 7000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 6 * tt))) * 0.12)
for c in [4.08, 18.14, 42.38]: whoosh(c, 0)
slide(9.0, -0.5); slide(9.0, 0.5); slide(10.3, -0.5); slide(10.3, 0.5)
for i in range(14): step(14.7 + i * 0.13, (-0.5, 0.5)[i % 2])
for t in [6.5, 18.5, 22.6, 33.5, 44.2]: pop(t)
stamp(24.45); stamp(29.65); stamp(39.75)
scribble(32.1, 32.6); scribble(34.4, 35.0); page(37.14)
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
