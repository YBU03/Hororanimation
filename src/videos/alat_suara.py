"""Alat bunyi bersama: muat efek, filter, gema, dan bunyi sintesis. Butuh numpy + ffmpeg."""
import json, os, subprocess, sys
import numpy as np
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "audio", "pasar-surup")  # rak efek suara bersama
SR = 44100
rng = np.random.default_rng(7)

def load(p, ch=1):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", str(ch), "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    return x.reshape(-1, ch) if ch > 1 else x
_c = {}
def sfx(n):
    if n not in _c:
        x = load(os.path.join(A, "sfx", n + ".mp3")); _c[n] = x / (np.abs(x).max() + 1e-9)
    return _c[n]
def filt(x, lo=0, hi=22050):
    n = len(x); X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(n, 1/SR)
    g = 1/np.sqrt(1+(f/hi)**6)
    if lo: g = g * (1/np.sqrt(1+(lo/np.maximum(f, 1))**6))
    return np.fft.irfft(X*(g if x.ndim == 1 else g[:, None]), n, axis=0).astype(np.float32)
def conv(x, ir):
    n = len(x)+len(ir)-1; m = 1 << int(np.ceil(np.log2(n)))
    return np.fft.irfft(np.fft.rfft(x, m)*np.fft.rfft(ir, m), m)[:n].astype(np.float32)
def reverb(x, sec=1.8, wet=.35, tone=4000):
    t = np.arange(int(sec*SR))/SR; ir = filt(rng.standard_normal(len(t))*np.exp(-t*6/sec), 150, tone); ir /= np.sqrt((ir**2).sum())
    w = conv(x, ir); o = w*wet; o[:len(x)] += x; return o
def speed(x, r): return np.interp(np.arange(0, len(x)-1, r), np.arange(len(x)), x).astype(np.float32)
def env(x, fi, fo):
    x = x.copy(); a, b = min(len(x), int(fi*SR)), min(len(x), int(fo*SR))
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b)
    return x
def loop(x, dur):
    n = int(dur*SR); k = min(int(.4*SR), len(x)//3)
    if len(x) >= n: return x[:n].copy()
    y = x.copy()
    while len(y) < n:
        z = x.copy(); z[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k)
        o = np.zeros(len(y)+len(z)-k, np.float32); o[:len(y)] += y; o[len(y)-k:] += z; y = o
    return y[:n]
# --- sintesis ---
def tones(fs, dec, amp=None, dur=3.0):
    t = np.arange(int(dur*SR))/SR; amp = amp or [1/(i+1) for i in range(len(fs))]
    y = sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f, d, a in zip(fs, dec, amp)); y *= np.minimum(1, t/.002); return (y/np.abs(y).max()).astype(np.float32)
def saron(f): return tones([f, f*2.76, f*5.4, f*1.003], [1.6, 4, 9, 1.4], [1, .35, .12, .5], 3.5)
def gong(f=62): return reverb(tones([f, f*1.48, f*2.02, f*2.7, f*3.6, f*1.006], [.55, .9, 1.2, 1.8, 2.6, .5], [1, .45, .35, .2, .12, .8], 7), 3, .4, 1500)
def batu(p=1.0):
    n = int(.22*SR); t = np.arange(n)/SR; y = filt(rng.standard_normal(n), 250*p, 1900*p)*np.exp(-t*38) + .7*np.sin(2*np.pi*170*p*t)*np.exp(-t*30); return (y/np.abs(y).max()).astype(np.float32)
def piring(): return reverb(tones([2150, 3380, 5240, 7010], [9, 12, 16, 22], None, .7), .7, .25, 7000)
def jantung():
    def b(a):
        t = np.arange(int(.3*SR))/SR; return a*np.sin(2*np.pi*(48+30*np.exp(-t*30))*t)*np.exp(-t*14)
    y = np.zeros(int(.75*SR)); y[:int(.3*SR)] += b(1); k = int(.24*SR); y[k:k+int(.3*SR)] += b(.7); return y.astype(np.float32)
def peluit():
    t = np.arange(int(1.1*SR))/SR; y = np.sin(2*np.pi*2750*t+9*np.sin(2*np.pi*24*t))*(np.minimum(1, t/.03)*np.minimum(1, (1.1-t)/.1)); return reverb(filt((y+.15*rng.standard_normal(len(t))).astype(np.float32), 1500, 5000), 2.4, .9, 3000)
def nada(f, d): t = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t).astype(np.float32)
def padam():
    n = int(.5*SR); t = np.arange(n)/SR; return filt(rng.standard_normal(n)*np.minimum(1, t/.02)*np.exp(-t*11), 200, 1600).astype(np.float32)*2

