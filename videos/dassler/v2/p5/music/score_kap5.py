# Original score for Kapitel V (new style), written here.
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
chord(0.3, ['G1', 'D2', 'G2', 'Bb3'], 3.8, 0.28)
boom(mus, 4.08, 0.7)
# divided town: playful-tense, staccato G minor
t = 4.2; i = 0
while t < 29.1:
    n = ['G3', 'Bb3', 'D4', 'Bb3', 'A3', 'C4', 'D4', 'F#3'][i % 8]; place(mus, t, piano(note_hz(n), 0.25, 0.12))
    if i % 4 == 0: kick(t, 0.35); place(mus, t, piano(note_hz(['G1', 'Eb2', 'C2', 'D2'][(i // 8) % 4]), 1.0, 0.18))
    t += 0.25; i += 1
chord(26.56, ['G1', 'D2', 'G2'], 2.6, 0.24)
# work + innovation: building B-flat major
arp(29.3, 41.8, [['Bb1', 'D4', 'F4', 'Bb4'], ['G1', 'D4', 'G4', 'Bb4'], ['Eb2', 'Eb4', 'G4', 'Bb4'], ['F1', 'C4', 'F4', 'A4']], 0.22, 0.14, 0.5)
# Bern: rain, tension, drums
boom(mus, 41.92, 0.8)
for i, ch in enumerate([['D1', 'A1', 'D2', 'F2'], ['Bb0', 'F1', 'Bb1', 'D2'], ['C1', 'G1', 'C2', 'E2'], ['A0', 'E1', 'A1', 'C#2']] * 2):
    if 42.0 + i * 1.65 < 55.2: chord(42.0 + i * 1.65, ch, 2.4, 0.22)
t = 42.0
while t < 55.2: kick(t, 0.55); kick(t + 0.4, 0.3); t += 0.8
# victory: big C major
boom(mus, 55.29, 1.0); chord(55.29, ['C2', 'G2', 'C3', 'E4', 'G4', 'C5'], 2.6, 0.32)
arp(55.4, 59.9, [['C2', 'G3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'B3', 'D4', 'G4'], ['C2', 'G3', 'C4', 'E4']], 0.2, 0.16, 0.7)
chord(59.95, ['A1', 'E2', 'A2', 'C3'], 2.6, 0.16)
arp(63.2, 70.3, [['C2', 'G3', 'C4', 'E4'], ['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'G3', 'B3', 'D4']], 0.25, 0.16, 0.5)
chord(70.0, ['C2', 'G2', 'C3', 'E4', 'G4'], 1.8, 0.24)
write('music.wav', reverb(mus, 2.0, 0.3, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def step(t, p):
    d = 0.1; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 200, 1500) * np.exp(-tt * 50) * 0.22, p)
def rain(t0, t1, g=0.12):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR; env = np.minimum(1, np.minimum(tt / 0.6, (t1 - t0 - tt) / 0.8))
    place(sfx, t0, bandpass(noise(t1 - t0), 1500, 9000) * env * g)
def ratchet(t0, t1):
    t = t0
    while t < t1:
        d = 0.03; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 2500, 7000) * np.exp(-tt * 120) * 0.25, 0.3); t += 0.07
def whistle(t, dur=0.9):
    tt = np.arange(int(SR * dur)) / SR; f = 2600 + 200 * np.sin(2 * np.pi * 30 * tt)
    place(sfx, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, (dur - tt) / 0.2) * 0.1)
for c in [4.08, 41.92, 55.29]: whoosh(c, 0)
for t in [10.3, 11.1, 12.1, 10.5, 11.3, 12.3, 14.3, 18.4, 22.4, 24.3, 24.9, 32.0, 39.0, 39.8]: pop(t)
for i in range(10): step(15.6 + i * 0.3, -0.3)
for t in [31.19, 58.05, 59.95]: page(t)
stamp(33.5); stamp(61.5)
ratchet(36.3, 37.3); ratchet(51.6, 54.8)
rain(42.0, 55.2, 0.14); rain(63.1, 67.2, 0.1)
whistle(55.3, 1.2)
applause(55.4, 59.9)
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
