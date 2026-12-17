# Original score for Dassler part 3 "Der Riss" (written here). Piano + sfx, stereo.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def arp(t0, t1, prog, step, vel, pat=(0, 1, 2, 1), grow=0.0):
    t = t0; i = 0
    while t < t1:
        ch = prog[int((t - t0) // (step * 8)) % len(prog)]
        v = vel * (1 + grow * (t - t0) / (t1 - t0))
        if i % 8 == 0: place(mus, t, piano(note_hz(ch[0]), step * 8, v * 1.1))
        place(mus, t, piano(note_hz(ch[1 + pat[i % len(pat)]]), step * 2.2, v))
        t += step; i += 1
chord(0.3, ['D1', 'A1', 'D2', 'F3'], 3.8, 0.3)
# home gets tight: D minor, restless, growing louder
arp(4.05, 22.2, [['D1', 'A3', 'D4', 'F4'], ['Bb0', 'Bb3', 'D4', 'F4'], ['G1', 'G3', 'Bb3', 'D4'], ['A0', 'A3', 'C#4', 'E4']], 0.3, 0.17, grow=0.8)
for i, n in enumerate(['A4', 'F4', 'E4', 'D4', None, 'F4', 'G4', 'A4', 'Bb4', 'A4', None, 'E4']):
    if n: place(mus, 6.2 + i * 0.6, piano(note_hz(n), 1.2, 0.12))
# war: heavy low chords
for i, ch in enumerate([['A0', 'E1', 'A1', 'C2'], ['F0', 'C1', 'F1', 'A1'], ['D1', 'A1', 'D2', 'F2'], ['E1', 'B1', 'E2', 'G#2']] * 2):
    if 22.4 + i * 1.6 < 33.0: chord(22.4 + i * 1.6, ch, 2.4, 0.26)
# the night: low pulse like a heartbeat, a few high notes
t = 33.1
while t < 56.0:
    place(mus, t, piano(note_hz('D1'), 0.6, 0.3)); place(mus, t + 0.28, piano(note_hz('D1'), 0.5, 0.2)); t += 1.1
for i, n in enumerate(['A5', 'G#5', 'A5', 'F5', 'E5', 'D5', 'C#5', 'D5']):
    place(mus, 34.0 + i * 2.6, piano(note_hz(n), 2.0, 0.1))
# legend: suspended, unresolved
chord(56.1, ['D2', 'G2', 'A3', 'D4', 'G4'], 4.0, 0.2)
for i, n in enumerate(['G5', 'A5', 'D5']): place(mus, 57.0 + i * 1.0, piano(note_hz(n), 1.6, 0.12))
# weapons factory: low staccato
t = 61.45
while t < 68.4:
    place(mus, t, piano(note_hz('D1'), 0.25, 0.28)); place(mus, t + 0.25, piano(note_hz('D2'), 0.2, 0.18)); t += 0.5
# war's end, arrest, betrayal: hollow C minor
for i, ch in enumerate([['C1', 'G1', 'C2', 'Eb3'], ['Ab0', 'Eb1', 'Ab1', 'C3'], ['F1', 'C2', 'F2', 'Ab3'], ['G0', 'D1', 'G1', 'B2']] * 2):
    if 68.6 + i * 2.1 < 85.2: chord(68.6 + i * 2.1, ch, 3.0, 0.22)
# you carry on: soft F major, a little light
arp(85.4, 94.2, [['F1', 'A3', 'C4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4'], ['D1', 'A3', 'D4', 'F4'], ['C2', 'G3', 'C4', 'E4']], 0.3, 0.15)
for i, n in enumerate(['C5', 'D5', 'F5', 'A5', 'G5', 'F5']): place(mus, 87.4 + i * 0.7, piano(note_hz(n), 1.3, 0.13))
chord(94.0, ['F1', 'C2', 'F2', 'A3', 'C4'], 2.6, 0.2)
write('music.wav', reverb(mus, 2.4, 0.38, 1))

# ---------- sfx ----------
def thump(t, g=1.0, f=55):
    d = 0.6; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9) * 0.9 + bandpass(noise(d), 60, 600) * np.exp(-tt * 12) * 0.6) * g)
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
def clink(t, p):
    d = 0.25; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * 2300 * tt) + 0.5 * np.sin(2 * np.pi * 3700 * tt)) * np.exp(-tt * 22) * 0.12, p)
def siren(t0, t1):
    tt = np.arange(int(SR * (t1 - t0))) / SR
    f = 520 + 260 * np.sin(2 * np.pi * 0.25 * tt - np.pi / 2)
    env = np.minimum(1, np.minimum(tt / 0.8, (t1 - t0 - tt) / 1.2))
    place(sfx, t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 0.12, -0.2)
def drone(t0, t1, g=0.35):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    y = bandpass(noise(t1 - t0), 70, 300) * (1 + 0.4 * np.sin(2 * np.pi * 9 * tt))
    env = np.minimum(1, np.minimum(tt / 1.5, (t1 - t0 - tt) / 1.5))
    place(sfx, t0, y * env * g, 0.1)
def engine(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    y = bandpass(noise(t1 - t0), 60, 400) * (1 + 0.6 * np.sin(2 * np.pi * 28 * tt))
    env = np.minimum(1, np.minimum(tt / 0.5, (t1 - t0 - tt) / 0.8))
    place(sfx, t0, y * env * 0.35, -0.3)
def step(t, p):
    d = 0.1; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, bandpass(noise(d), 200, 1500) * np.exp(-tt * 50) * 0.25, p)

for t in [6.65, 7.65, 10.05, 26.57, 27.57, 29.87, 38.05, 44.6, 48.0, 49.1, 51.68, 53.74, 59.08, 66.43, 69.15, 72.35, 78.26, 83.53, 87.51, 92.21]: pop(t)
for i, t in enumerate([16.6, 17.3, 17.9, 18.4, 18.8, 19.1]): clink(t, (-0.5, 0.5)[i % 2])
thump(20.08, 1.0, 70)                     # door slam
for t in [22.4, 56.1, 81.15]: page(t)
for t in [57.7, 76.0, 82.0, 62.3]: stamp(t)
siren(37.3, 42.0)
drone(37.3, 56.0)
for t, g in [(39.2, 0.6), (40.6, 0.5), (43.9, 0.7), (46.5, 0.45), (50.2, 0.6), (54.6, 0.4)]: thump(t, g, 42)
for i in range(6): step(41.9 + i * 0.28, (-0.4, 0.4)[i % 2])
engine(68.6, 71.8)
for i in range(12): step(70.9 + i * 0.32, 0.4)
for i in range(9): step(75.1 + i * 0.31, (-0.3, 0.3)[i % 2])
t = 85.5
while t < 87.1: knock(t); t += 0.33
t = 89.3
while t < 91.6: knock(t); t += 0.33
write('sfx.wav', reverb(sfx, 0.9, 0.25, 2))
