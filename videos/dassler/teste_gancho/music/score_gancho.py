# Original pulsing score for the fast hook test (written here). Synth drums + bass + piano, stereo.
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
    place(sfx, t - 0.12, bandpass(noise(d), 500, 5000) * env * 0.45, p)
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

# --- driving part 0.3 .. 15.2 (D minor, 120 bpm) ---
beat = 0.5; t = 0.3; i = 0
roots = ['D2', 'D2', 'Bb1', 'Bb1', 'F2', 'F2', 'C2', 'C2']
while t < 13.35:
    kick(t, 0.9 if i % 2 == 0 else 0.6)
    if i % 2 == 1: snare(t, 0.7)
    hat(t + 0.25, 0.4); hat(t, -0.4)
    bass(t, roots[(i // 2) % 8]); bass(t + 0.25, roots[(i // 2) % 8], 0.2, 0.3)
    t += beat; i += 1
for k, ch in enumerate([['D3', 'F3', 'A3', 'D4'], ['Bb2', 'D3', 'F3', 'Bb3'], ['F2', 'A3', 'C4', 'F4'], ['C3', 'E3', 'G3', 'C4']] * 2):
    if 0.3 + k * 2.0 < 13.3: chord(0.3 + k * 2.0, ch, 1.8, 0.16)
for k, n in enumerate(['A4', 'D5', 'F5', 'E5', 'D5', 'C5', 'A4', 'G4', 'A4', 'D5', 'F5', 'A5', 'G5']):
    ding(0.55 + k * 1.0, n, 0.1)
boom(mus, 13.45, 1.0); chord(13.45, ['D1', 'A1', 'D2', 'F3', 'A3'], 1.8, 0.3)
# --- rewind / baby: music box lullaby 17.0 .. 23.4 (D major, soft) ---
for k, n in enumerate(['A5', 'F#5', 'D5', 'F#5', 'A5', 'B5', 'A5', 'F#5', 'E5', 'F#5', 'D5', None, 'E5']):
    if n: ding(17.0 + k * 0.5, n, 0.09)
for k, ch in enumerate([['D3', 'F#3', 'A3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']]):
    chord(17.0 + k * 2.0, ch, 2.0, 0.08)
# --- Rudolf: a sour low note, then the title hit ---
chord(23.5, ['D1', 'Ab1', 'D2'], 1.4, 0.32); boom(mus, 23.5, 0.8)
boom(mus, 25.0, 1.1); chord(25.0, ['D1', 'A1', 'D2', 'F3', 'A3', 'D4'], 3.0, 0.3)
write('music.wav', reverb(mus, 1.6, 0.25, 1))

# --- sfx ---
for c, p in [(1.95, 0.5), (3.45, -0.5), (5.45, 0.5), (6.55, 0), (8.2, -0.5), (10.75, 0), (16.95, -0.5), (18.05, 0.5), (19.2, -0.5), (20.3, 0), (21.78, 0.3)]: whoosh(c, p)
riser(11.4, 13.4, 0.35)
boom(sfx, 13.42, 0.5)
scratch(15.25)
tape_rewind(15.55, 16.9)
for t in [0.45, 9.55, 9.75, 17.3, 22.0]: pop(t)
for t in [18.25, 18.45, 19.4, 19.6]: stamp(t)
riser(22.4, 23.45, 0.3)
write('sfx.wav', reverb(sfx, 0.7, 0.2, 2))
