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
    place(sfx, t - 0.12, bandpass(noise(d), 400, 3500) * env * 0.12, p)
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

# --- v3 summary: driving part 0.3 .. 24.5 (D minor, 120 bpm), builds in the second half ---
beat = 0.5; t = 0.3; i = 0
roots = ['D2', 'D2', 'Bb1', 'Bb1', 'F2', 'F2', 'C2', 'C2']
while t < 24.4:
    kick(t, 0.9 if i % 2 == 0 else 0.6)
    if i % 2 == 1: snare(t, 0.7 if t < 13.7 else 0.85)
    hat(t + 0.25, 0.4); hat(t, -0.4)
    if t > 13.7: hat(t + 0.125, 0.0); hat(t + 0.375, 0.0)
    bass(t, roots[(i // 2) % 8]); bass(t + 0.25, roots[(i // 2) % 8], 0.2, 0.3)
    t += beat; i += 1
chs = [['D3', 'F3', 'A3', 'D4'], ['Bb2', 'D3', 'F3', 'Bb3'], ['F2', 'A3', 'C4', 'F4'], ['C3', 'E3', 'G3', 'C4']]
k = 0
while 0.3 + k * 2.0 < 24.3: chord(0.3 + k * 2.0, chs[k % 4], 1.8, 0.16 if k < 7 else 0.2); k += 1
mel = ['A4', 'D5', 'F5', 'E5', 'D5', 'C5', 'A4', 'G4', 'A4', 'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', 'A4', 'D5', 'F5', 'A5', 'C6', 'A5', 'G5', 'F5']
for k, n in enumerate(mel): ding(0.55 + k * 1.0, n, 0.1)
boom(mus, 10.64, 0.7)                      # bunker line
boom(mus, 16.22, 0.6)                      # the city splits
# --- held moment 24.56 .. 29.2: drums out, one low piano chord, then the graves ---
chord(24.56, ['D1', 'A1', 'D2', 'F3', 'A3'], 2.6, 0.22)
chord(27.26, ['Bb0', 'F1', 'Bb1', 'D3', 'F3'], 1.9, 0.18)
# --- rewind 29.2 .. 32.0, then music box lullaby for the baby ---
for k, n in enumerate(['A5', 'F#5', 'D5', 'F#5', 'A5', 'B5', 'A5']):
    ding(32.05 + k * 0.5, n, 0.09)
chord(32.05, ['D3', 'F#3', 'A3'], 2.0, 0.08); chord(34.05, ['G2', 'B2', 'D3'], 1.7, 0.08)
# --- Rudolf: sour low note, then the title hit ---
chord(35.75, ['D1', 'Ab1', 'D2'], 1.2, 0.32); boom(mus, 35.75, 0.8)
boom(mus, 36.9, 1.1); chord(36.9, ['D1', 'A1', 'D2', 'F3', 'A3', 'D4'], 2.6, 0.3)
write('music.wav', reverb(mus, 1.6, 0.25, 1))

# --- sfx: few, soft ---
for c, p in [(3.73, 0.4), (13.76, -0.4)]: whoosh(c, p)
riser(8.6, 10.6, 0.3)
riser(22.6, 24.5, 0.3)
scratch(29.9)
tape_rewind(30.1, 31.95)
for t in [6.1, 6.35, 6.6, 6.85]: pop(t)                 # the four medals
for t in [17.5, 19.0]: stamp(t)                          # PUMA / adidas signs
riser(34.7, 35.72, 0.3)
write('sfx.wav', reverb(sfx, 0.7, 0.2, 2))
