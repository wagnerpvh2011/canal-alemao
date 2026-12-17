# Original score for Dassler part 2 (written here). Piano + sfx, stereo.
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
chord(0.3, ['F1', 'C2', 'F2', 'A3'], 3.8, 0.3)
# brothers' company: bright F major, lively
arp(4.15, 49.2, [['F1', 'A3', 'C4', 'F4'], ['Bb1', 'Bb3', 'D4', 'F4'], ['C2', 'G3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4']], 0.25, 0.22)
mel = ['C5', 'F5', 'A5', 'G5', 'F5', None, 'D5', 'F5', 'E5', 'C5', None, None, 'C5', 'D5', 'E5', 'F5']
for k in range(4):
    for i, n in enumerate(mel):
        if n: place(mus, 8.15 + k * 8.0 + i * 0.5, piano(note_hz(n), 1.0, 0.15))
# Berlin: open fifths, a short call
for i, ch in enumerate([['C2', 'G2', 'C3', 'G3'], ['F1', 'C2', 'F2', 'C3'], ['G1', 'D2', 'G2', 'D3']]):
    chord(49.2 + i * 1.8, ch, 2.6, 0.27)
for i, n in enumerate(['G4', 'C5', 'E5', 'G5']): place(mus, 49.4 + i * 0.35, piano(note_hz(n), 1.2, 0.2))
# dark times: D minor, sparse low chords
for i, ch in enumerate([['D1', 'A1', 'D2', 'F2'], ['Bb0', 'F1', 'Bb1', 'D2'], ['G1', 'D2', 'G2', 'Bb2'], ['A0', 'E1', 'A1', 'C#2']] * 2):
    if 54.5 + i * 2.2 < 63.6: chord(54.5 + i * 2.2, ch, 3.0, 0.24)
# the track and Owens: G major build, faster
arp(63.8, 78.8, [['G1', 'B3', 'D4', 'G4'], ['E1', 'B3', 'E4', 'G4'], ['C2', 'C4', 'E4', 'G4'], ['D2', 'A3', 'D4', 'F#4']], 0.2, 0.2)
# gold and the world: C major, triumphant, ends soft
chord(78.85, ['C2', 'G2', 'C3', 'E4', 'G4', 'C5'], 2.6, 0.32)
arp(81.4, 86.0, [['C2', 'G3', 'C4', 'E4'], ['A1', 'A3', 'C4', 'E4'], ['F1', 'A3', 'C4', 'F4'], ['G1', 'G3', 'B3', 'D4']], 0.28, 0.2)
for i, n in enumerate(['E5', 'G5', 'C6', 'B5', 'G5', 'E5', 'D5', 'C5']): place(mus, 81.6 + i * 0.5, piano(note_hz(n), 1.0, 0.18))
chord(86.0, ['C2', 'G2', 'C3', 'E4', 'G4'], 2.4, 0.26)
write('music.wav', reverb(mus, 2.2, 0.35, 1))
# sfx
def knock(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 45) * 0.5 + bandpass(noise(d), 800, 4000) * np.exp(-tt * 70) * 0.2, 0.25)
def coin(t):
    d = 0.35; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, (np.sin(2 * np.pi * 2900 * tt) + 0.6 * np.sin(2 * np.pi * 4300 * tt)) * np.exp(-tt * 14) * 0.18, 0.3)
for t in [4.6, 4.9]: knock(t)
for t in [5.95, 8.9, 9.9, 13.5, 14.5, 23.6, 28.2, 30.3, 31.3, 32.3, 40.1, 44.8, 45.6, 46.6, 65.4, 68.65, 70.25, 77.4, 81.4]: pop(t)
for i in range(5): coin(14.6 + i * 0.22)
for t in [17.8]: stamp(t)
for t in [15.8, 30.1, 34.2, 38.3, 58.3, 59.2]: page(t)
for i, t in enumerate([78.95, 79.25, 79.55, 79.85]):
    place(sfx, t, piano(note_hz(['C6', 'E6', 'G6', 'C7'][i]), 0.8, 0.12), 0.2 * (i - 1.5))
t = 73.0
while t < 75.0: knock(t); t += 0.4
applause(49.5, 54.0)
applause(79.0, 81.6)
write('sfx.wav', reverb(sfx, 0.9, 0.25, 2))
