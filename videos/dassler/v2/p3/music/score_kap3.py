# Original score for Kapitel III (new style), written here.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def kick(t, g=1.0):
    d = 0.35; tt = np.arange(int(SR * d)) / SR; f = 50 + 90 * np.exp(-tt * 30)
    place(mus, t, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.8 * g)
def boom(buf, t, g=1.0):
    d = 2.2; tt = np.arange(int(SR * d)) / SR; f = 38 + 60 * np.exp(-tt * 6)
    place(buf, t, (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.2) + bandpass(noise(d), 40, 900) * np.exp(-tt * 5) * 0.5) * g)
def arp(t0, t1, prog, step, vel, kickg=0.0, grow=0.0):
    t = t0; i = 0
    while t < t1:
        ch = prog[int((t - t0) // (step * 8)) % len(prog)]; v = vel * (1 + grow * (t - t0) / (t1 - t0))
        if i % 8 == 0: place(mus, t, piano(note_hz(ch[0]), step * 8, v * 1.1))
        place(mus, t, piano(note_hz(ch[1 + (0, 1, 2, 1)[i % 4]]), step * 2.2, v))
        if kickg and i % 4 == 0: kick(t, kickg)
        t += step; i += 1
chord(0.3, ['D1', 'A1', 'D2', 'F3'], 3.8, 0.28)
# tension at home: D minor, growing
arp(4.1, 17.2, [['D1', 'A3', 'D4', 'F4'], ['Bb0', 'Bb3', 'D4', 'F4'], ['G1', 'G3', 'Bb3', 'D4'], ['A0', 'A3', 'C#4', 'E4']], 0.25, 0.14, 0.45, grow=0.8)
# war: heavy chords + drums
boom(mus, 17.26, 0.9)
for i, ch in enumerate([['A0', 'E1', 'A1', 'C2'], ['F0', 'C1', 'F1', 'A1'], ['D1', 'A1', 'D2', 'F2'], ['E1', 'B1', 'E2', 'G#2']] * 2):
    if 17.3 + i * 1.6 < 27.1: chord(17.3 + i * 1.6, ch, 2.4, 0.24)
t = 17.3
while t < 27.1: kick(t, 0.5); t += 0.8
# night / bunker: heartbeat pulse + high notes
t = 27.3
while t < 53.2:
    kick(t, 0.6); kick(t + 0.28, 0.35); t += 1.1
for i, n in enumerate(['A5', 'G#5', 'A5', 'F5', 'E5', 'D5', 'C#5', 'D5', 'E5']):
    place(mus, 28.0 + i * 2.6, piano(note_hz(n), 2.0, 0.1))
chord(47.2, ['D2', 'G2', 'A3', 'D4', 'G4'], 2.0, 0.22)
# weapons factory: staccato
t = 53.4
while t < 59.2:
    place(mus, t, piano(note_hz('D1'), 0.25, 0.26)); place(mus, t + 0.25, piano(note_hz('D2'), 0.2, 0.16)); t += 0.5
# peace, Americans, arrest: hollow C minor
chord(59.32, ['C2', 'G2', 'C3', 'Eb3', 'G3'], 3.0, 0.22)
for i, ch in enumerate([['C1', 'G1', 'C2', 'Eb3'], ['Ab0', 'Eb1', 'Ab1', 'C3'], ['F1', 'C2', 'F2', 'Ab3'], ['G0', 'D1', 'G1', 'B2']] * 2):
    if 62.9 + i * 1.6 < 74.8: chord(62.9 + i * 1.6, ch, 2.4, 0.2)
# carry on: soft F major with light pulse
arp(74.9, 82.7, [['F1', 'A3', 'C4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4'], ['D1', 'A3', 'D4', 'F4'], ['C2', 'G3', 'C4', 'E4']], 0.25, 0.14, 0.4)
# pause + CTA: light, playful
for i, n in enumerate(['C5', 'E5', 'G5', 'E5', 'F5', 'A5', 'G5', 'E5', 'D5', 'C5']):
    place(mus, 84.1 + i * 0.5, piano(note_hz(n), 0.6, 0.1))
chord(87.9, ['F2', 'C3', 'A3', 'C4'], 2.0, 0.16); chord(90.2, ['C2', 'G2', 'E3', 'C4'], 2.6, 0.18)
write('music.wav', reverb(mus, 2.0, 0.32, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def thump(t, g=1.0, f=55):
    d = 0.6; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9) * 0.9 + bandpass(noise(d), 60, 600) * np.exp(-tt * 12) * 0.6) * g)
def clink(t, p):
    d = 0.25; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * 2300 * tt) + 0.5 * np.sin(2 * np.pi * 3700 * tt)) * np.exp(-tt * 22) * 0.1, p)
def siren(t0, t1):
    tt = np.arange(int(SR * (t1 - t0))) / SR; f = 520 + 260 * np.sin(2 * np.pi * 0.25 * tt - np.pi / 2)
    env = np.minimum(1, np.minimum(tt / 0.8, (t1 - t0 - tt) / 1.2)); place(sfx, t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 0.1, -0.2)
def drone(t0, t1, g=0.3):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    y = bandpass(noise(t1 - t0), 70, 300) * (1 + 0.4 * np.sin(2 * np.pi * 9 * tt)); env = np.minimum(1, np.minimum(tt / 1.5, (t1 - t0 - tt) / 1.5))
    place(sfx, t0, y * env * g, 0.1)
def engine(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR
    y = bandpass(noise(t1 - t0), 60, 400) * (1 + 0.6 * np.sin(2 * np.pi * 28 * tt)); env = np.minimum(1, np.minimum(tt / 0.5, (t1 - t0 - tt) / 0.8))
    place(sfx, t0, y * env * 0.3, -0.3)
def step(t, p):
    d = 0.1; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 200, 1500) * np.exp(-tt * 50) * 0.22, p)
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
def click(t):
    d = 0.04; tt = np.arange(int(SR * d)) / SR; place(sfx, t, bandpass(noise(d), 2000, 8000) * np.exp(-tt * 120) * 0.35)
def typing(t0, t1):
    t = t0
    while t < t1: click(t); t += 0.09 + 0.05 * rng.random()
for c in [4.08, 27.24, 82.86]: whoosh(c, 0)
for i, t in enumerate([11.5, 12.1, 12.6, 13.1, 13.5, 13.9]): clink(t, (-0.5, 0.5)[i % 2])
thump(14.75, 1.0, 70)
for t in [17.26, 48.64, 59.32, 70.58]: page(t)
for t in [49.95, 66.5, 71.0]: stamp(t)
siren(27.3, 32.0); drone(27.3, 47.0)
for t, g in [(30.9, 0.6), (31.5, 0.5), (32.4, 0.4), (36.0, 0.3), (41.0, 0.3), (45.0, 0.25)]: thump(t, g, 42)
for i in range(10): step(32.3 + i * 0.22, (-0.4, 0.4)[i % 2])
thump(54.2, 0.7, 60)
for t in [57.1, 57.3, 57.5, 57.7, 57.9, 58.1]: thump(t, 0.3, 90)
engine(63.0, 66.0)
t = 75.0
while t < 76.4: knock(t); t += 0.3
for t in [6.4, 7.0, 19.9, 21.8, 33.0, 35.0, 43.2, 62.0, 80.0]: pop(t)
typing(84.5, 87.2)
click(89.1)
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
