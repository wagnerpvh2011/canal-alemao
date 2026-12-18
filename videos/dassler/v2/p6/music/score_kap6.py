# Original score for Kapitel VI + Final (new style), written here.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def kick(t, g=1.0):
    d = 0.35; tt = np.arange(int(SR * d)) / SR; f = 50 + 90 * np.exp(-tt * 30)
    place(mus, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.8 * g)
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
        t += step; i += 1
chord(0.3, ['A1', 'E2', 'A2', 'C4'], 3.8, 0.26)
# years pass, the brands grow: steady A minor -> C
arp(4.1, 11.4, [['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['G1', 'G3', 'B3', 'D4']], 0.25, 0.14, 0.4)
# deaths: very sparse, low
for i, ch in enumerate([['A0', 'E1', 'A1', 'C3'], ['F0', 'C1', 'F1', 'A2'], ['D1', 'A1', 'D2', 'F3'], ['E1', 'B1', 'E2', 'G#3']]):
    chord(11.6 + i * 3.0, ch, 3.6, 0.18)
for i, n in enumerate(['E5', 'C5', 'A4', 'B4', 'G#4', 'A4']): place(mus, 12.0 + i * 1.8, piano(note_hz(n), 2.2, 0.08))
# cemetery: hush
chord(23.8, ['A1', 'E2', 'C3', 'E3'], 3.0, 0.14); chord(26.8, ['F1', 'C2', 'A2', 'C3'], 3.0, 0.14)
# 2009 the peace game: warm, hopeful, light pulse in F major
boom(mus, 29.94, 0.6)
arp(30.0, 43.2, [['F1', 'A3', 'C4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['D1', 'A3', 'D4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4']], 0.25, 0.15, 0.45)
chord(43.34, ['F2', 'C3', 'A3', 'C4', 'F4'], 2.4, 0.22)
# Ein Leben: recap theme, building
chord(45.79, ['D2', 'A2', 'F3', 'A3'], 1.0, 0.2)
arp(46.8, 58.7, [['D2', 'A3', 'D4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4'], ['F1', 'A3', 'C4', 'F4'], ['C2', 'G3', 'C4', 'E4']], 0.22, 0.15, 0.55)
# bunker callback + question: suspended, unresolved
chord(58.88, ['D2', 'G2', 'A3', 'D4', 'G4'], 3.0, 0.18)
chord(61.72, ['D1', 'A1', 'E2', 'A3'], 1.6, 0.18)
for i, n in enumerate(['A4', 'D5', 'E5', 'A5']): place(mus, 63.4 + i * 0.6, piano(note_hz(n), 1.4, 0.1))
chord(67.3, ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'], 2.6, 0.2); chord(69.8, ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'], 3.0, 0.22)
write('music.wav', reverb(mus, 2.2, 0.34, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def kickball(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR; place(sfx, t, (np.sin(2 * np.pi * 140 * tt) * np.exp(-tt * 40) * 0.5 + bandpass(noise(d), 500, 3000) * np.exp(-tt * 60) * 0.2), 0.2)
def crack(t):
    d = 0.5; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 1500, 7000) * np.exp(-tt * 10) * 0.3)
def click(t):
    d = 0.04; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 2000, 8000) * np.exp(-tt * 120) * 0.3)
for c in [4.08, 29.94, 45.79]: whoosh(c, 0)
crack(14.5)
for t in [9.0, 22.0, 30.0, 38.2, 40.0, 65.4, 65.8, 66.2]: pop(t)
for t in [34.3, 35.6, 36.9]: kickball(t)
applause(41.0, 43.2)
for t in [47.0, 52.2]: page(t)
click(63.6); click(64.1)
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
