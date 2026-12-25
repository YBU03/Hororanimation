#!/usr/bin/env python3
"""Desain suara Warung Tengah Alas episode 2: vokal.wav + efek -> public/audio/warung-alas-2/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "warung-alas-2")
D = json.load(open(os.path.join(V, "data", "timing.json"))); TOTAL = D["total"]; N = int(TOTAL*SR)
st = {s["id"]: s["mulai"] for s in D["shots"]}; en = {s["id"]: s["selesai"] for s in D["shots"]}
say = lambda s, k=0: [x for x in D["baris"] if x["shot"] == s][k]
vo = load(os.path.join(B, "vokal.wav"))[:N]; vo = np.pad(vo, (0, N-len(vo))); db = lambda g: 10**(g/20)
def ketuk(p=1.0):
    n = int(.35*SR); t = np.arange(n)/SR; y = np.sin(2*np.pi*118*p*t)*np.exp(-t*26)+.6*np.sin(2*np.pi*241*p*t)*np.exp(-t*40)+.5*filt(rng.standard_normal(n), 300, 2200)*np.exp(-t*90); return reverb((y/np.abs(y).max()).astype(np.float32), .9, .3, 2500)
def listrik():
    n = int(.09*SR); t = np.arange(n)/SR; return (filt(rng.standard_normal(n), 1800, 9000)*np.exp(-t*60)*2).astype(np.float32)

def beduk():
    n = int(1.6*SR); t = np.arange(n)/SR; y = np.sin(2*np.pi*(72+26*np.exp(-t*22))*t)*np.exp(-t*4)+.25*filt(rng.standard_normal(n), 200, 1200)*np.exp(-t*60); return reverb((y/np.abs(y).max()).astype(np.float32), 2.6, .5, 1200)
def derau(d): # lampu listrik berdengung
    t = np.arange(int(d*SR))/SR; y = np.sign(np.sin(2*np.pi*100*t))*.5+np.sin(2*np.pi*200*t); return filt((y*(.7+.3*filt(rng.standard_normal(len(t)), 0, 9))).astype(np.float32), 90, 2600)*.5
def sengau(y): return np.tanh(filt(y, 420, 3000)*2.4)*.55 # lewat pengeras suara
def lompat(p=1.0): # pocong mendarat
    n = int(.5*SR); t = np.arange(n)/SR; y = np.sin(2*np.pi*(58+50*np.exp(-t*30))*p*t)*np.exp(-t*11)+.5*filt(rng.standard_normal(n), 120, 900)*np.exp(-t*28); return reverb((y/np.abs(y).max()).astype(np.float32), 1.2, .3, 1400)
def tuang(d=1.1):
    n = int(d*SR); t = np.arange(n)/SR; y = filt(rng.standard_normal(n)*(.6+.4*filt(rng.standard_normal(n), 0, 30)*8), 500, 3200); return env((y/np.abs(y).max()).astype(np.float32), .1, .2)
def koin(): return reverb(tones([3100, 4650, 7350, 9200], [11, 14, 18, 24], None, .6), .5, .2, 8000)
def lalat(d):
    t = np.arange(int(d*SR))/SR; f = 205+14*np.sin(2*np.pi*.9*t)+7*np.sin(2*np.pi*3.7*t); y = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)); return (filt(y.astype(np.float32), 300, 3500)*(.55+.45*np.sin(2*np.pi*1.3*t))).astype(np.float32)
def potong(p):
    x = load(os.path.join(B, "dialog", p)); x = x/np.abs(x).max(); k = np.where(np.abs(x) > .03)[0]; return x[k[0]:k[-1]]
def kunti(r=1.12, wet=.7): # tawa dari atap
    x = potong("tawa-kunti.wav"); y = potong("tawa-kunti2.wav"); z = np.concatenate([speed(x, r), np.zeros(int(.08*SR), np.float32), speed(y, r*.94)*.8]); return reverb(filt(z, 300, 6500), 2.8, wet, 5000)
def tetes(p=1.0): return reverb(speed(potong_sfx("tetes-dekat"), p), 1.0, .3, 5000)
def potong_sfx(n): x = sfx(n); k = np.where(np.abs(x) > .05)[0]; return x[k[0]:k[0]+int(.5*SR)].copy()
def geram(d=1.6): # yang besar
    t = np.arange(int(d*SR))/SR; f = 46+6*np.sin(2*np.pi*.8*t); y = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(.6+.4*np.sin(2*np.pi*23*t))+.6*filt(rng.standard_normal(len(t)), 60, 500)*2; return env(reverb(filt(y.astype(np.float32), 40, 700), 1.4, .3, 900)[:len(t)], .3, .4)
def gelasgetar(): return env(np.concatenate([speed(piring(), 1.1)[:int(.05*SR)] for _ in range(9)]), .01, .25)
B4 = say("S04", 1)["mulai"]; B9 = say("S09", 1)["mulai"]; BUKA = say("S10")["mulai"]+1.05; B14 = say("S14", 1)["mulai"]-.1; BL = say("S16")["mulai"]+1.25; B17 = say("S17", 1)["mulai"]; H18 = say("S18")["mulai"]+.95; CUT = en["S25"]-.3

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Kuntilanak": w = reverb(filt(y, 90, 9000), 2.0, .24)*1.25; e2 = filt(speed(y, 1.0), 300, 3000); z = np.zeros(len(w)+int(.09*SR), np.float32); z[:len(w)] = w; z[int(.09*SR):int(.09*SR)+len(e2)] += e2*.22; w = z
    elif k == "Perempuan": w = reverb(filt(y, 70, 10000), 1.3, .15)*1.15; pan = .15
    if w is not None: dry[a:b] = 0; m = min(len(w), N-a); voc[a:a+m, 0] += w[:m]*(1-pan); voc[a:a+m, 1] += w[:m]
voc += dry[:, None]
fx = np.zeros((N, 2), np.float32)
def put(x, t, g, pan=0.0):
    a = int(t*SR)
    if a >= N: return
    x = x[:N-a]; p = (pan+1)*np.pi/4; fx[a:a+len(x), 0] += x*db(g)*np.cos(p)*1.41; fx[a:a+len(x), 1] += x*db(g)*np.sin(p)*1.41
def bed(n, a, b, g, fi=.6, fo=.6, lo=0, hi=22050, r=1.0):
    x = sfx(n) if isinstance(n, str) else n; x = speed(x, r) if r != 1 else x; L = loop(x, b-a); Q = loop(np.roll(x, len(x)//3), b-a)
    for c, y in ((-.7, L), (.7, Q)): put(env(filt(y, lo, hi), fi, fo), a, g-3, c)
sl = [174.6, 200.5, 230.4, 264.6, 304.0]
def lagu(t, seq, d=.55, g=-22, hi=2600):
    for i, q in enumerate(seq): put(filt(reverb(saron(sl[q]), 3, .7), 0, hi), t+i*d, g, -.3+.2*(i % 4))


# ===== 1. Tawa di atap =====
put(kunti(1.0, .5), .02, -8, .3); put(sfx("hentak1"), .02, -11); bed("angin", 0, en["S02"], -20, .1, .4); bed("jangkrik", 1.4, en["S01"], -26, 1, .3); bed("dengung", .3, en["S02"], -21, .5, .3); put(reverb(speed(sfx("papan")[:int(.8*SR)], 1.2), 1.2, .4), 2.5, -13, .4)
for i in range(2): put(jantung(), st["S02"]+.1+i*.85, -8)
bed("napas", st["S02"], en["S02"], -21, .1, .2, 0, 2600)
bed("drone", st["S03"], en["S05"], -21, 1.5, .2, 0, 900); put(tetes(1.1), say("S03")["mulai"]+2.0, -12); put(env(sfx("desir-gelap"), .6, .5), say("S03")["mulai"]+.4, -22, .2)
bed(filt(sfx("kertas"), 600, 7000), st["S04"]+.1, en["S04"], -23, .3, .2); bed("desis", B4, en["S04"], -24, .3, .1, 0, 5000); put(env(sfx("dentum"), .02, 1), B4+.05, -11); put(jantung(), st["S04"]+1.3, -9); put(jantung(), B4+1.5, -8)
put(sfx("whoosh"), st["S05"]+.05, -12); put(ketuk(.8), st["S05"]+.34, -13); put(jantung(), st["S05"]+.6, -8)
bed("dengung", st["S06"], en["S06"], -20, .3, .05); bed("paduan", st["S06"], en["S06"], -23, .8, .1, 0, 1800); put(env(sfx("desir-gelap"), .05, .5), st["S06"]+.02, -13); put(reverb(speed(sfx("papan")[:int(1.0*SR)], .7), 1, .3), st["S06"]+.1, -15)
for i in range(3): put(jantung(), st["S06"]+.25+i*1.5, -9)
put(env(sfx("dentum"), .02, 1), say("S07")["selesai"]-.05, -11)
bed("piano", st["S08"], en["S08"]+.1, -17, .3, .4); lagu(st["S08"]+.2, [2, 1, 0], .9, -22); put(sfx("detak")[:int(.3*SR)], st["S08"]+.3, -20)
bed("dengung", st["S09"], B9+.6, -19, .1, .6); bed("napas", st["S09"], en["S09"], -20, .1, .4, 0, 2600); y = kunti(1.05, 1.0); put(filt(env(y, .01, 1.8), 200, 2200), B9+.1, -15, .7); put(sfx("whoosh"), B9+.05, -15, .5); bed("jangkrik", B9+1.2, BUKA, -26, .8, .02)
# ===== 2. Perempuan =====
put(sfx("hentak2"), BUKA+.44, -9); put(env(sfx("dentum"), .01, 1.3), BUKA+.44, -8); put(jantung(), BUKA+1.0, -8); bed("angin", BUKA+.4, en["S13"], -24, .5, .5)
for i, z in enumerate([4, 3, 2, 3, 4, 3, 1, 0]): put(reverb(saron(sl[z]*1.5), 3, .9), st["S11"]+.1+i*.68, -22, -.4+.2*(i % 4))
bed("drone", st["S11"]+1.5, en["S12"], -24, 1, .3, 0, 800); put(sfx("kertas"), st["S13"]+.02, -13); put(jantung(), say("S13")["selesai"], -9)
put(piring(), st["S14"]+.35, -20, .1); put(tuang(.5), st["S14"]+.7, -26); bed("dengung", B14, en["S15"], -21, 1, .3)
for i in range(6): put(tetes(1.0-.04*i), B14+.1+i*.62, -11, [-.15, .15][i % 2])
put(jantung(), st["S15"]+1.3, -8)
# ===== 3. Pantulan =====
put(reverb(sfx("papan")[:int(.7*SR)], 1, .3), st["S16"]+.15, -13, .4); bed(filt(sfx("kertas"), 300, 5000), BL-.1, BL+.9, -19, .2, .3); bed("drone", st["S16"], H18, -20, 1.5, .02, 0, 1000); bed("paduan", BL, H18, -21, 1.2, .02, 0, 2000)
for i in range(5): put(jantung(), st["S17"]+.05+i*.86, -8)
put(env(sfx("dentum"), .02, 1.4), B17+1.2, -8); put(env(sfx("desir-gelap"), .4, .5), B17+.8, -14); r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.7*SR)); put(r[-k:], H18-k/SR, -14)
put(sfx("whoosh"), H18-.25, -11); put(ketuk(.7), H18, -6); put(piring(), H18+.02, -13); bed("napas", H18+.1, en["S18"], -17, .1, .2, 0, 2600)
put(env(sfx("desir-gelap"), .02, .5), st["S19"]+.02, -13); put(sfx("hentak1"), st["S19"]+.02, -13); bed("dengung", st["S19"], en["S19"], -20, .3, .1); put(jantung(), say("S19")["mulai"]+1.5, -8); put(jantung(), say("S19")["selesai"]+.02, -7)
put(sfx("whoosh"), st["S20"]+.02, -14, .4); bed("jangkrik", st["S20"]+.3, en["S21"], -25, .6, .4)
for i in range(3): put(koin(), say("S20", 1)["mulai"]-.08+i*.16, -16, [-.1, .1, .3][i])
bed("piano", st["S21"], en["S21"]+.1, -18, .4, .3); lagu(st["S21"]+.2, [2, 3, 4, 3, 2], .7, -21)
# ===== 4. Yang besar =====
bed("api", st["S22"]+.3, CUT, -19, 1.5, .01, 200, 8000); bed("burung-pagi", st["S22"], en["S22"]-1.2, -28, .2, .8); bed("drone", st["S22"]+1.2, CUT, -19, 2, .01, 0, 900); put(sfx("kertas"), st["S23"]+.02, -14)
put(lompat(.7), st["S23"]+1.6, -14, .3); put(lompat(.65), st["S24"]+.6, -12, .3); put(gelasgetar(), st["S24"]+.65, -22); put(jantung(), st["S24"]+1.2, -9); put(lompat(.62), st["S24"]+1.9, -10, .2); put(gelasgetar(), st["S24"]+1.95, -20)
for i, o in enumerate((.1, .85, 1.55)): put(lompat(.6-.05*i), st["S25"]+o, -5+i, [.2, -.2, 0][i]); put(env(sfx("dentum"), .01, .8), st["S25"]+o, -8+i); put(gelasgetar(), st["S25"]+o+.05, -17)
put(geram(CUT-st["S25"]-1.55), st["S25"]+1.6, -8); put(sfx("hentak2"), st["S25"]+1.72, -6); r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), 1.6*SR)); put(r[-k:], CUT-k/SR, -11)
put(gong(54), st["S26"]+.05, -7); put(sfx("kertas"), st["S26"]+.1, -13); bed("jangkrik", st["S26"]+.4, TOTAL, -28, .6, 1)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(BUKA+.3, .13), (CUT, st["S26"]-CUT)]
for a, d in hening: fx[int(a*SR):int((a+d)*SR)] *= .03
act = np.abs(vo) > .02
for lbl, m in [("semua", act)]+[(s, act & (np.arange(N) >= st[s]*SR) & (np.arange(N) < en[s]*SR)) for s in st if any(x["shot"] == s for x in D["baris"])]:
    r_ = 20*np.log10(np.sqrt((voc[m]**2).mean())/np.sqrt((fx[m]**2).mean()+1e-9))
    if lbl == "semua" or r_ < 8: print("vokal vs efek", lbl, f"{r_:.1f} dB")
print("hening:", [round(i*.25, 2) for i in range(int(TOTAL*4)) if np.sqrt(((voc+fx)[int(i*.25*SR):int((i+1)*.25*SR)]**2).mean()) < db(-52)])
y = voc+fx; y = y/max(1, np.abs(y).max()/.98)
# naikkan rata (bukan loudnorm dinamis) supaya hentakan tetap terasa, lalu batasi puncaknya
raw = y.astype(np.float32).tobytes(); IN = ["ffmpeg", "-hide_banner", "-nostats", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-"]; C = "acompressor=threshold=-16dB:ratio=2:attack=10:release=150"
g = 0
for _ in range(3):
    F = f"{C},volume={g:.2f}dB,aresample=176400,alimiter=limit=.82:level=0:attack=3:release=60,aresample=44100"
    o = subprocess.run(IN+["-af", F+",ebur128", "-f", "null", "-"], input=raw, capture_output=True).stderr.decode(); g += -14.5-float(o.rsplit("I:", 1)[1].split()[0])
subprocess.run(IN+["-loglevel", "error", "-af", F, os.path.join(B, "final.wav")], input=raw, check=True)
