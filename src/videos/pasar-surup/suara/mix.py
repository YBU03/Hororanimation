#!/usr/bin/env python3
"""Desain suara Pasar Surup: vokal + efek + suasana -> public/audio/pasar-surup/final.wav
Butuh numpy dan ffmpeg. Juga menulis ../data/timing.json (dipakai timeline.ts dan gerak mulut)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(V, "..", "..", "..", "public", "audio", "pasar-surup")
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
    n = int(dur*SR); k = int(.4*SR)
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

# --- waktu ---
tl = json.load(open(os.path.join(V, "suara", "timing.json")))
st, en, t0 = {}, {}, 0.0
for i in range(1, 41):
    s = f"S{i:02}"; e = [x for x in tl if x["shot"] == s][-1]["akhir_shot"]; st[s], en[s] = t0, e; t0 = e
st["S41"], en["S41"] = t0, t0+4.2
TOTAL = en["S41"]; N = int(TOTAL*SR)
say = lambda s, k=0: [x for x in tl if x["shot"] == s][k]

vo = load(os.path.join(A, "vokal.wav"))[:N]; vo = np.pad(vo, (0, N-len(vo)))
# gerak mulut: amplop vokal per frame
fps = 30; nf = int(np.ceil(TOTAL*fps)); lev = np.array([np.sqrt((vo[int(i/fps*SR):int((i+1)/fps*SR)]**2).mean()) if int(i/fps*SR) < N-10 else 0 for i in range(nf)])
lev = np.clip(lev/.16, 0, 1)
os.makedirs(os.path.join(V, "data"), exist_ok=True)
json.dump(dict(fps=fps, total=round(TOTAL, 3), shots=[dict(id=s, mulai=round(st[s], 3), selesai=round(en[s], 3)) for s in st],
    baris=[dict(shot=x["shot"], tokoh=x["tokoh"], teks=x["teks"], mulai=x["mulai"], selesai=x["selesai"]) for x in tl], mulut=[round(float(v), 2) for v in lev]),
    open(os.path.join(V, "data", "timing.json"), "w"), ensure_ascii=False)
# warna suara per tokoh
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in tl:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); seg = vo[a:b].copy(); w = None
    if x["tokoh"] == "Perempuan": w = reverb(filt(seg, 90, 9000), 2.4, .38)
    elif "uara" in x["tokoh"]: w = reverb(seg, 2.6, .7)
    elif x["shot"] in ("S26", "S27", "S28"): w = reverb(seg, 1.4, .18)
    elif x["shot"] == "S34": w = filt(seg, 420, 3400)*1.25
    if w is not None:
        dry[a:b] = 0; m = min(len(w), N-a); voc[a:a+m] += w[:m, None]
voc += dry[:, None]

fx = np.zeros((N, 2), np.float32)
db = lambda g: 10**(g/20)
def put(x, t, g, pan=0.0):
    a = int(t*SR)
    if a >= N: return
    x = x[:N-a]; p = (pan+1)*np.pi/4; fx[a:a+len(x), 0] += x*db(g)*np.cos(p)*1.41; fx[a:a+len(x), 1] += x*db(g)*np.sin(p)*1.41
def bed(n, a, b, g, fi=.6, fo=.6, lo=0, hi=22050, r=1.0):
    x = sfx(n) if isinstance(n, str) else n; x = speed(x, r) if r != 1 else x
    L = loop(x, b-a); Rr = loop(np.roll(x, len(x)//3), b-a)
    for c, y in ((-.7, L), (.7, Rr)): put(env(filt(y, lo, hi), fi, fo), a, g-3, c)

# ===== 1. Pembuka =====
bed("hujan", 0, en["S03"]-.7, -21, .3, .5, 0, 1500)
put(reverb(speed(sfx("pintu")[:int(1.9*SR)], .8), 1.2, .3), .0, -11, -.2)
put(sfx("petir")[:int(4*SR)], .1, -15); bed("drone", 0, en["S03"]-.35, -24, 1, .1, 0, 900)
for k, p in ((.3, -.3), (1.25, .2), (2.3, -.1), (3.3, .3)): put(reverb(sfx("tetes-dekat")[:int(.9*SR)], 1, .3), st["S02"]+k, -17, p)
put(sfx("kertas"), st["S03"]+.12, -13); put(jantung(), en["S03"]-.75, -9)
# ===== 2. Adu cepat =====
bed("angin", st["S04"], en["S13"]-.1, -23, .8, .15); bed("burung", st["S04"], st["S06"]+.35, -19, .5, .25)
put(sfx("kertas"), st["S04"]+.25, -13); put(reverb(sfx("gagak")[:int(1.6*SR)], 2, .7, 2500), st["S04"]+1.7, -23, .6)
bed("langkah-pelan", st["S05"], st["S06"]+1, -17, .1, .4, 0, 1500)
put(env(sfx("desir-gelap"), .1, .5), st["S06"]+.9, -17, .5); bed("dengung", st["S06"]+.8, en["S08"], -24, .8, .6)
bed("langkah", st["S08"], en["S08"]+.2, -13, .05, .5, 0, 1700, 1.25); put(sfx("whoosh"), st["S08"]+.1, -19, .4)
bed("napas", st["S09"]+.3, en["S09"]-.2, -21, .5, .5, 0, 3000, .95); put(env(sfx("dentum"), .01, 2), say("S09", 2)["mulai"]-.1, -13)
# ===== 3. Pagar batu =====
bed("dengung", st["S10"], st["S14"], -25, 1.5, .1); put(gong(), say("S10", 1)["mulai"]+.9, -19)
put(reverb(speed(sfx("papan")[:int(2*SR)], .75), 1, .3), st["S11"]+.1, -15, .3)
put(sfx("klik"), st["S12"]+.05, -9); put(tones([1320, 1760], [18, 14], None, .3), st["S12"]+.12, -19)
k0 = st["S13"]+.75
put(sfx("hentak1"), k0, -8); put(sfx("hentak2"), k0+.06, -11)
for i in range(13): put(reverb(batu(rng.uniform(.7, 1.4)), .8, .2), k0+.1+i*.085+rng.uniform(0, .05), -10-i*.6, rng.uniform(-.3, .8))
put(env(sfx("desir-gelap"), .05, .3), en["S13"]-.35, -14)
put(filt(nada(52, 2.1), 30, 200)*np.linspace(0, 1, int(2.1*SR)), st["S14"]+.7, -16)     # hening, lalu dengung nyaris tak terdengar
bed("gumam-pasar", st["S15"]+.5, en["S15"]-.02, -20, 2.4, .02, 200, 2600); bed("dengung", st["S15"], en["S15"]-.02, -21, .8, .02)
put(jantung(), st["S16"]+.15, -5); put(jantung(), st["S16"]+.95, -8)
bed("angin", st["S17"], en["S17"]+.3, -20, .8, .6); put(reverb(sfx("gagak")[:int(1.6*SR)], 2.4, .8, 2500), st["S17"]+1.35, -21, -.5)
# ===== 4. Kebohongan =====
bed("jangkrik", st["S18"], st["S20"], -23, .5, .4); bed("angin", st["S18"], st["S21"], -27)
put(peluit(), st["S18"]+.1, -25, -.6); put(peluit(), st["S18"]+1.7, -29, .6); bed("langkah-pelan", st["S18"], en["S18"], -21, .2, .3, 0, 1400)
put(env(filt(sfx("desis")[:int(.45*SR)], 700, 3200), .01, .05), st["S19"]+.02, -17, -.4); bed("drone", st["S19"]+1.2, en["S20"], -24, 1, .3, 0, 700)
put(sfx("klik"), st["S20"]+1.35, -6); put(sfx("hentak2"), st["S20"]+1.38, -14); put(env(sfx("dentum"), .01, 1.4)[:int(2*SR)], st["S20"]+1.4, -17)
bed("hujan-poster", st["S21"], en["S21"]+.2, -18, .1, .4); put(sfx("hentak1"), st["S21"]+.3, -15); put(sfx("kertas"), st["S21"]+.3, -10)
bed("piano", st["S22"]-.1, en["S22"]+.2, -17, .3, 1); bed("jangkrik", st["S22"], en["S22"], -30)
put(piring(), st["S22"]+.35, -20, .1); put(piring(), st["S22"]+3.0, -18, .5)
# ===== 5. Pasar =====
bed("jangkrik", st["S23"], st["S24"]+.6, -24, .4, .4); bed("angin", st["S23"], st["S24"]+1, -23); bed("langkah-pelan", st["S23"], en["S23"], -22, .1, .3, 0, 1300)
put(sfx("kertas"), st["S23"]+.2, -13); bed("dengung", st["S23"]+1, st["S25"]+1.1, -24, 2, .05)
put(gong(70), st["S24"]+.1, -12); bed("gumam-pasar", st["S24"]+.2, st["S25"]+1.1, -17, 1.2, .03, 120, 4200); bed("api", st["S24"]+.5, st["S25"]+1.1, -29)
for i in range(5): put(sfx("kertas"), st["S24"]+.25+i*.22, -19-i*.5, -.6+i*.3)
sl = [174.6, 200.5, 230.4, 264.6, 304.0]; seq = [2, 4, 3, 1, 2, 0, 3, 4, 2, 1, 0, 2]
for i, q in enumerate(seq):
    tt = st["S24"]+.6+i*.46
    if tt < st["S25"]+1.0: put(filt(reverb(saron(sl[q]*2), 2.2, .6), 0, 3000), tt, -23+rng.uniform(-2, 1), rng.uniform(-.5, .5))
hh = st["S25"]+1.12; put(sfx("dentum"), hh, -8); put(env(sfx("desir-gelap"), .01, .5), hh, -13)                   # keramaian berhenti serentak
bed("dengung", st["S26"], en["S30"], -23, .8, .8); bed("api", st["S26"], st["S30"]+2.2, -31)
for s, o in (("S26", .4), ("S26", 2.6), ("S26", 4.3), ("S27", .2), ("S27", 3.4)): put(reverb(batu(.8), .9, .25), st[s]+o, -13, .3)
for i, q in enumerate([4, 2, 1]): put(filt(reverb(saron(sl[q]), 3, .8), 0, 1800), st["S28"]+.3+i*1.1, -22, -.3+i*.3)
bed("drone", st["S28"], en["S29"], -21, 2.4, .3, 0, 1200); r = sfx("riser"); put(env(filt(r, 0, 2500), .5, .1), en["S29"]-len(r)/SR if en["S29"]-len(r)/SR > st["S28"] else st["S28"], -23)
put(env(sfx("desir-gelap"), .05, .5), st["S30"]+.05, -15)
u = say("S30", 1)["mulai"]
for i in range(4): put(padam(), u+.35+i*.42, -13, [-.8, .8, -.4, .4][i])
put(env(sfx("dentum"), .01, 1.5), say("S30", 1)["selesai"]+.05, -10)
# ===== 6. Yang satu lagi =====
bed("hujan", st["S31"], en["S32"]+.2, -23, .4, .4, 0, 1500); bed("piano", st["S31"]-.05, say("S32", 1)["mulai"]-.12, -17, .2, .03)
put(jantung(), say("S32", 1)["selesai"]+.15, -8); bed("drone", say("S32", 1)["mulai"]-.1, en["S32"], -21, .1, .2, 0, 700)
for i, o in enumerate((.1, .55, .9, 1.7, 2.1, 2.9)): put(sfx("notif"), st["S33"]+o, -20-i % 3, [-.4, .4, 0][i % 3])
put(env(sfx("ketik"), .02, .2), st["S33"]+.3, -22); bed("angin", st["S34"], st["S35"]+1.6, -20, .1, .1, 350, 3500); bed("burung", st["S34"], st["S35"]+.6, -23, .1, .2, 400, 4000)
put(sfx("klik"), st["S34"]+.02, -12); bed("langkah-pelan", st["S34"], st["S35"]+1, -20, .1, .3, 300, 3000)
put(env(sfx("desir-gelap"), .1, .4), say("S35", 0)["mulai"]+1.2, -14, .6); bed("dengung", say("S35", 1)["mulai"]-.4, en["S35"], -19, .3, .02)
g = sfx("glitch"); put(g, st["S36"]+.0, -11); put(env(nada(980, 1.1), .01, .02), st["S36"]+.35, -27); put(sfx("hentak2"), st["S36"]+1.45, -12)
bed("burung-pagi", st["S37"], st["S38"]+.6, -20, .7, .5); bed("angin", st["S37"], en["S38"], -25)
bed("napas", st["S38"]+.8, en["S38"]+.1, -14, .4, .3, 0, 900, .7)
for i in range(3): put(jantung(), st["S38"]+.9+i*.95, -11+i)
# ===== 7. Penutup =====
bed("angin-kencang", st["S39"], st["S40"]+.1, -23, 1, .1); bed("dengung", st["S39"]+1, st["S40"]+.1, -23, 2, .05)
put(env(sfx("dentum"), .01, 2), say("S39", 1)["selesai"]-.15, -15)
bed("gumam-pasar", st["S40"], en["S40"]-.05, -25, .3, .1, 200, 1800); bed("api", st["S40"], en["S40"]-.6, -30, .1, .1); put(padam(), en["S40"]-.75, -10)
put(gong(56), st["S41"]+.1, -8); put(sfx("kertas"), st["S41"]+.1, -12); bed("dengung", st["S41"], TOTAL, -27, .3, 2)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.25, 0, 1); duck = 1-(1-db(-4.5))*e
fx *= duck[:, None]; fx *= db(1.5)
s = int(.02*SR); m = np.concatenate([np.zeros(0)]); act = np.abs(vo) > .02
rv, rf = np.sqrt((voc[act]**2).mean()), np.sqrt((fx[act]**2).mean()); print(f"vokal vs efek saat bicara: {20*np.log10(rv/rf):.1f} dB | total {TOTAL:.2f} dtk")
silent = [round(i*.25, 2) for i in range(int(TOTAL*4)) if np.sqrt(((voc+fx)[int(i*.25*SR):int((i+1)*.25*SR)]**2).mean()) < db(-52)]; print("jendela hening (<-52 dB):", silent)
y = voc+fx; pk = np.abs(y).max(); y = y/max(1, pk/.98)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", "acompressor=threshold=-16dB:ratio=2:attack=10:release=150,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=44100", os.path.join(A, "final.wav")], input=y.astype(np.float32).tobytes(), check=True)
