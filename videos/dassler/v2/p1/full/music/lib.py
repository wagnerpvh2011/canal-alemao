import numpy as np, wave, json
SR = 48000
def note_hz(n):  # 'C#4'
    names = {'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
    s = n[0]; acc = 0; i = 1
    if n[1] in '#b': acc = 1 if n[1] == '#' else -1; i = 2
    o = int(n[i:]); m = 12 * (o + 1) + names[s] + acc
    return 440 * 2 ** ((m - 69) / 12)
rng = np.random.default_rng(3)
def piano(f, dur, vel=0.5):
    n = int(SR * dur); t = np.arange(n) / SR; y = np.zeros(n)
    for h, a in [(1, 1), (2, .45), (3, .22), (4, .12), (5, .06), (6, .03)]:
        ff = f * h * (1 + 0.0004 * h * h)
        y += a * np.sin(2 * np.pi * ff * t) * np.exp(-t * (1.2 + 0.9 * h) * (f / 260) ** 0.35)
    att = np.minimum(1, t / 0.004); y *= att
    y[: int(SR * .01)] += rng.normal(0, .02, int(SR * .01)) * np.linspace(1, 0, int(SR * .01))
    pan = float(np.clip(np.log2(f / 262) * 0.45, -0.75, 0.75))   # low notes left, high notes right
    return pan2(y * vel, pan)
def pan2(y, pan):
    a = (pan + 1) * np.pi / 4
    return np.stack([y * np.cos(a), y * np.sin(a)], 1) * np.sqrt(2)
def place(buf, t, y, pan=0.0):
    if y.ndim == 1: y = pan2(y, pan)
    i = int(t * SR); j = min(len(buf), i + len(y)); buf[i:j] += y[: j - i]
from scipy.signal import fftconvolve
def reverb(x, secs, wet, seed):
    r = np.random.default_rng(seed); n = int(SR * secs); tt = np.arange(n) / SR
    out = x.copy()
    for c in range(2):
        ir = r.normal(0, 1, n) * np.exp(-tt * 6.9 / secs); ir[: int(SR * 0.012)] = 0
        ir /= np.sqrt(np.sum(ir ** 2))
        out[:, c] += wet * fftconvolve(x[:, c], ir)[: len(x)]
    return out
def write(name, y):
    st = y / (np.max(np.abs(y)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())

TOTAL = 103.2
mus = np.zeros((int(SR * (TOTAL + 3)), 2))
sfx = np.zeros_like(mus)
def noise(d): return rng.normal(0, 1, int(SR * d))
def bandpass(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
def stamp(t):
    d = 0.35; tt = np.arange(int(SR * d)) / SR
    place(sfx, t, pan=(-0.35 if t < 4 else 0.35), y=(np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 18) * 0.9 + bandpass(noise(d), 200, 2500) * np.exp(-tt * 30) * 0.5))
def page(t):
    d = 0.5; tt = np.arange(int(SR * d)) / SR
    env = np.sin(np.pi * np.minimum(1, tt / d)) ** 2
    place(sfx, t, bandpass(noise(d), 1500, 9000) * env * 0.35, 0.5 if t < 12 else -0.5)
_pp = 0.5
def pop(t):
    d = 0.12; tt = np.arange(int(SR * d)) / SR
    global _pp; _pp = -_pp; place(sfx, t, np.sin(2 * np.pi * (900 - 4000 * tt) * tt) * np.exp(-tt * 40) * 0.4, _pp * 0.4)
def applause(t0, t1):
    for k in range(int((t1 - t0) * 70)):
        tc = t0 + rng.uniform(0, t1 - t0); d = 0.03; tt = np.arange(int(SR * d)) / SR
        fade = min(1, (tc - t0) / 0.6, (t1 - tc) / 0.8)
        place(sfx, tc, bandpass(noise(d), 800, 6000) * np.exp(-tt * 120) * 0.25 * fade, rng.uniform(-0.9, 0.9))
def tick(t0, t1):
    t = t0
    while t < t1: pop(t); t += 0.5
