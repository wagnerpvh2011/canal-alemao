# Original score for Dassler part 1 (written here, no existing melody). Piano + sfx, stereo.
from lib import *
def chord(t, notes, dur, vel):
    for n in notes: place(mus, t, piano(note_hz(n), dur, vel))
def arp(t0, t1, prog, step, vel, pat=(0, 1, 2, 1)):
    t = t0; i = 0
    while t < t1:
        ch = prog[int((t - t0) // (step * 8)) % len(prog)]
        if i % 8 == 0: place(mus, t, piano(note_hz(ch[0]), step * 8, vel * 1.1))
        place(mus, t, piano(note_hz(ch[1 + pat[i % len(pat)]]), step * 2.2, vel))
        t += step; i += 1
# hook: A minor, tense
arp(0.0, 18.6, [['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['E1', 'G#3', 'B3', 'E4']], 0.29, 0.30)
for t, n in [(0.6, 'E5'), (2.9, 'C5'), (5.2, 'B4'), (7.5, 'A4'), (9.8, 'C5'), (12.1, 'E5'), (14.4, 'D5'), (16.7, 'E5')]:
    place(mus, t, piano(note_hz(n), 2.4, 0.28))
chord(18.95, ['A1', 'E2', 'A2', 'C3'], 4.0, 0.33)
# childhood: C major, gentle
arp(22.7, 62.2, [['C2', 'G3', 'C4', 'E4'], ['G1', 'G3', 'B3', 'D4'], ['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4']], 0.33, 0.22)
mel = ['E5', 'D5', 'C5', 'D5', 'E5', 'E5', 'E5', None, 'D5', 'D5', 'E5', 'D5', 'C5', None, 'G4', None]
for k in range(4):
    for i, n in enumerate(mel):
        if n: place(mus, 30.6 + k * 10.56 + i * 0.66, piano(note_hz(n), 1.2, 0.17))
# war and hard times: D minor, sparse
for i, ch in enumerate([['D2', 'A2', 'D3', 'F3'], ['A1', 'E2', 'A2', 'C#3'], ['Bb1', 'F2', 'Bb2', 'D3'], ['A1', 'E2', 'A2', 'C#3']] * 2):
    if 62.4 + i * 1.6 < 75.0: chord(62.4 + i * 1.6, ch, 2.4, 0.26)
# workshop: hopeful build in F major, ends on C
arp(75.2, 93.3, [['F1', 'A3', 'C4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['D2', 'A3', 'D4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4']], 0.27, 0.24)
for i, n in enumerate(['C5', 'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'F5']): place(mus, 86.3 + i * 0.5, piano(note_hz(n), 1.0, 0.2))
chord(93.3, ['F1', 'C2', 'F2', 'A3', 'C4', 'F4'], 3.0, 0.3)
write('music.wav', reverb(mus, 2.2, 0.35, 1))
# sfx
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
for t in [0.4, 0.9, 5.1, 5.5, 29.6, 30.1, 30.9, 38.7, 40.6, 40.9, 41.2, 48.0, 49.2, 58.5, 60.15, 68.4, 73.5, 76.6, 80.0, 83.8, 91.5]: pop(t)
for t in [8.9, 52.5, 62.5]: stamp(t)
for t in [16.9, 25.6, 62.4]: page(t)
t = 33.25
while t < 35.6: knock(t); t += 0.35
write('sfx.wav', reverb(sfx, 0.9, 0.25, 2))
