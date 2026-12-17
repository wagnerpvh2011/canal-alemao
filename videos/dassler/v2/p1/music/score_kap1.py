# Original score for Kapitel I (new style), written here. Soft pulse + piano + sfx, stereo.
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
chord(0.3, ['D2', 'A2', 'D3', 'F#3'], 3.8, 0.28)
# birth, town, family: warm D major pulse
arp(4.1, 17.9, [['D2', 'F#3', 'A3', 'D4'], ['B1', 'F#3', 'B3', 'D4'], ['G1', 'G3', 'B3', 'D4'], ['A1', 'E3', 'A3', 'C#4']], 0.25, 0.15, 0.5)
# brothers: playful staccato G major
t = 18.0; i = 0
while t < 31.4:
    n = ['G3', 'B3', 'D4', 'B3', 'C4', 'E4', 'D4', 'B3'][i % 8]; place(mus, t, piano(note_hz(n), 0.25, 0.14))
    if i % 4 == 0: kick(t, 0.4); place(mus, t, piano(note_hz(['G1', 'C2', 'D2', 'G1'][(i // 8) % 4]), 1.0, 0.18))
    t += 0.25; i += 1
# bakery at dawn: slow, sleepy
for k, ch in enumerate([['F2', 'C3', 'A3'], ['Bb1', 'F3', 'D4'], ['C2', 'G3', 'E4'], ['F2', 'A3', 'C4']] * 2):
    if 31.5 + k * 1.4 < 42.0: chord(31.5 + k * 1.4, ch, 2.0, 0.14)
# war: dark drums
boom(mus, 42.24, 1.0); chord(42.24, ['D1', 'A1', 'D2', 'F2'], 3.0, 0.3)
t = 43.3
while t < 50.2:
    kick(t, 0.7); kick(t + 0.25, 0.35); t += 1.0
for k, ch in enumerate([['D1', 'A1', 'D2'], ['Bb0', 'F1', 'Bb1'], ['A0', 'E1', 'A1']]):
    chord(43.3 + k * 2.3, ch, 2.4, 0.22)
chord(49.0, ['D2', 'F#2', 'A2', 'D3'], 1.6, 0.2)
# crazy idea, laundry -> workshop: building pulse
arp(50.4, 65.0, [['D2', 'A3', 'D4', 'F#4'], ['G1', 'G3', 'B3', 'D4'], ['E2', 'G3', 'B3', 'E4'], ['A1', 'A3', 'C#4', 'E4']], 0.25, 0.15, 0.6)
# night sewing: tender
for k, n in enumerate(['F#4', 'A4', 'D5', 'C#5', 'B4', 'A4', 'F#4', 'E4', 'D4']):
    place(mus, 65.2 + k * 0.75, piano(note_hz(n), 1.6, 0.11))
chord(65.2, ['D2', 'A2', 'F#3'], 3.0, 0.14); chord(68.2, ['B1', 'F#2', 'D3'], 3.0, 0.14)
# Sport!
boom(mus, 72.27, 1.0); chord(72.27, ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'], 2.8, 0.3)
write('music.wav', reverb(mus, 1.8, 0.3, 1))

def whoosh(t, p=0.0):
    d = 0.32; tt = np.arange(int(SR * d)) / SR; env = np.sin(np.pi * tt / d) ** 2
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
def tick(t):
    d = 0.03; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, bandpass(noise(d), 2000, 6000) * np.exp(-tt * 150) * 0.3, 0.5)
def whirr(t0, t1):
    n = int(SR * (t1 - t0)); tt = np.arange(n) / SR; f = 80 + 140 * tt / (t1 - t0)
    place(sfx, t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.08 * np.minimum(1, tt / 0.4) + bandpass(noise(t1 - t0), 200, 900) * 0.06)
cuts = [4.08, 7.13, 10.12, 13.65, 15.07, 18.39, 20.72, 22.53, 24.0, 26.12, 27.88, 30.22, 31.56, 33.91, 35.16, 38.32, 40.75, 42.24, 43.27, 45.97, 47.52, 49.0, 50.36, 53.59, 55.42, 57.69, 60.9, 65.14, 67.52, 69.92, 72.27]
for c in [4.08, 42.24, 55.42]: whoosh(c, 0)   # only a few, soft (reference has almost none)
for t in [7.4, 11.0, 13.8, 15.4, 15.9, 16.7, 18.7, 22.7, 22.9, 23.2, 24.2, 24.6, 26.2, 26.9, 31.9, 34.1, 38.4, 39.0, 41.0, 44.2, 49.2, 53.9, 55.8, 59.8, 62.5, 65.8]: pop(t)
boom(sfx, 42.24, 0.6)
for t, g in [(44.0, 0.35), (45.2, 0.3), (46.4, 0.4), (47.0, 0.25)]: boom(sfx, t, g)
for k in range(12): tick(35.3 + k * 0.25)
for t in [57.9, 58.3, 58.7]: page(t)
whirr(60.95, 65.0)
t = 65.3
while t < 67.4: knock(t); t += 0.3
write('sfx.wav', reverb(sfx, 0.8, 0.22, 2))
