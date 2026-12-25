#!/usr/bin/env python3
"""Desain suara Warung Tengah Alas episode 1: vokal.wav + efek -> public/audio/warung-alas-1/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "warung-alas-1")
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
L2 = say("S02", 1)["selesai"]-.42; F8 = st["S08"]+2.93; Z15 = say("S15", 1)["selesai"]+.05; F16 = say("S16")["mulai"]+.9
q = say("S18"); T18 = [q["mulai"]+.75, q["mulai"]+1.75, q["selesai"]-.15, q["selesai"]+.4]; F19 = en["S19"]-.42; CUT = en["S24"]-.23

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if s == "S05": w = reverb(filt(y, 70, 9000), 1.0, .1)*1.1
    elif s == "S12": w = reverb(filt(y, 45, 5200), 1.3, .16)*1.35; pan = .2
    elif s == "S14" and k == "Bagas": w = y*1.15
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


# ===== 1. Pembuka =====
bed("jangkrik", 0, st["S02"], -21, .1, .05); bed("angin", 0, en["S01"], -23, .2, .1); bed(derau(3), 0, en["S01"], -25, .05, .05); put(gong(46), .02, -12); put(env(sfx("dentum"), .01, 1.5), .02, -13)
for i in range(4): put(listrik(), 3.32+i*.3, -12)
m = say("S02", 1)["mulai"]-.12; bed("gumam-pasar", st["S02"], m, -15, .03, .04); bed("burung-pagi", st["S02"], m, -23, .03, .04); put(piring(), st["S02"]+.35, -19, -.4); put(piring(), st["S02"]+1.2, -21, .4)
put(sfx("klik"), m, -9); bed("jangkrik", m, L2-.12, -24, .05, .01); bed(derau(3), m, L2-.12, -27, .02, .01)
put(listrik(), L2-.13, -8); put(sfx("hentak1"), L2, -6); put(env(sfx("dentum"), .01, 1.4), L2, -6); put(env(sfx("desir-gelap"), .01, .5), L2, -10); put(jantung(), L2+.5, -9)
# ===== 2. Penjaga baru =====
lagu(st["S03"]+.3, [2, 1, 3, 2, 0, 1, 3, 2], .6, -22); bed("jangkrik", st["S03"]+.4, en["S03"], -28, .4, .3); put(sfx("kertas"), st["S03"]+1.1, -22)
bed("langkah-pelan", st["S04"], en["S04"], -16, .05, .1, 0, 2000); bed("burung", st["S04"], en["S05"], -24, .2, .8); bed("angin", st["S04"], en["S06"], -23, .5, .4)
bed("drone", st["S05"]+1.6, en["S06"], -21, 1, .3, 0, 900); put(jantung(), say("S05")["selesai"]+.02, -9)
bed(speed(sfx("langkah"), 1.35), st["S06"], en["S06"], -15, .05, 1.8, 0, 2200); put(beduk(), st["S06"]+.55, -10, -.4); put(beduk(), st["S06"]+1.9, -12, -.4); put(sfx("gagak"), st["S06"]+2.2, -20, .6)
# ===== 3. Aturan =====
put(sfx("pintu"), st["S07"]-.05, -10, -.3); put(sfx("kertas"), st["S07"]+.7, -15); bed("jangkrik", st["S07"], en["S10"], -27, .3, .4); put(filt(sfx("kertas"), 300, 9000), say("S07", 1)["mulai"]+.75, -10); put(env(sfx("dentum"), .02, 1), say("S07", 1)["mulai"]+.8, -13)
bed(derau(4), st["S08"], F8, -21, .05, .02); put(sfx("kertas"), st["S08"]+.12, -13); bed(lalat(3), st["S08"], en["S08"], -33, .2, .2)
for i in range(4): put(listrik(), F8+i*.21, -10)
put(sfx("kertas"), st["S09"]+.12, -13); put(tuang(), st["S09"]+.02, -17, -.2); bed("dengung", st["S09"]+1.4, en["S09"], -19, 1.8, .03); put(jantung(), en["S09"]-.75, -9)
lagu(st["S10"]+.05, [3, 4, 3, 4], .3, -18, 4000); put(reverb(potong("tawa-bagas.wav"), .8, .12), say("S10")["selesai"]-.25, -9, -.2)
# ===== 4. Pembeli pojok =====
put(gong(110), st["S11"]+.02, -15, .1); put(gong(110), st["S11"]+1.5, -18, .1); bed("angin", st["S11"], en["S14"], -23, .5, .3); bed("dengung", st["S11"]+1.4, st["S15"], -22, 1.8, .4); put(jantung(), en["S11"]-.7, -9)
put(reverb(speed(sfx("papan")[:int(.8*SR)], .75), 1, .3), st["S12"]-.12, -13, .4); put(env(sfx("dentum"), .05, 1), say("S12")["selesai"]+.02, -10); put(jantung(), say("S12")["selesai"]+.1, -8)
for i in range(6): put(reverb(sfx("detak")[:int(.25*SR)], .6, .25, 3000), st["S13"]+.05+i*.5, -14, -.3)
bed(lalat(3), st["S13"]+1.0, en["S13"], -25, .2, .1)
bed("drone", st["S14"], Z15-.35, -21, 1, .02, 0, 1000); put(jantung(), st["S14"]+.3, -9); put(jantung(), say("S14", 1)["selesai"]+.02, -6)
for i in range(3): put(jantung(), st["S15"]+.3+i*1.25, -8)
bed("napas", st["S15"], Z15-.35, -21, .3, .02, 0, 2400); put(reverb(sfx("kertas")[:int(.6*SR)], 1, .3), say("S15", 1)["mulai"]-.1, -16)
put(sfx("hentak2"), Z15+.03, -5); put(env(sfx("dentum"), .01, 1.4), Z15+.03, -5); put(env(sfx("desir-gelap"), .01, .5), Z15+.03, -8); put(lompat(), Z15+.05, -6)
# ===== 5. Lampu =====
bed(derau(3), st["S16"], F16, -23, .1, .01); bed("jangkrik", st["S16"], F16, -25, .2, .01)
for i in (1, 3, 6, 8, 11, 13): put(listrik(), F16+i/11, -9, .3)
put(jantung(), F16+.4, -8); bed("angin-kencang", st["S17"], T18[0], -20, .4, .2); bed("drone", st["S17"], en["S18"], -19, .8, .05, 0, 1000); bed("paduan", st["S17"]+.4, en["S18"], -22, 1, .1, 0, 1600)
for i in range(3): put(lompat(.9+.1*i), st["S17"]+.55+i*.42, -13, [-.5, .4, 0][i])
for i, x in enumerate(T18):
    put(listrik(), x-.16, -8); put(sfx("klik"), x-.17, -10); put(lompat(1.05-.07*i), x, -8+i*1.4, [-.2, .2, -.1, 0][i]); put(lompat(1.2-.1*i), x+.07, -13+i, [.6, -.6, .5, -.5][i])
    if i < 3: put(jantung(), x+.35, -9)
put(sfx("hentak1"), T18[3]+.02, -5); put(env(sfx("dentum"), .01, 1), T18[3], -5); r = env(filt(sfx("riser"), 0, 5000), .3, .01); k = int(min(len(r), 2.2*SR)); put(r[-k:], T18[3]-k/SR, -14)
bed("napas", st["S19"], F19, -15, .05, .02, 0, 2600); bed("dengung", st["S19"], F19, -18, .05, .01);
for i in range(4): put(filt(speed(sfx("papan")[:int(.25*SR)], 2.2), 900, 8000), st["S19"]+.15+i*.5, -17); put(jantung(), st["S19"]+.05+i*.52, -8)
for o in (2, 6): put(listrik(), st["S19"]+o/9, -11)
put(sfx("klik"), F19, -5); bed(derau(3), F19, en["S20"], -25, .01, .3); bed("jangkrik", say("S20", 1)["mulai"]+.3, en["S22"], -25, .8, .5); put(env(sfx("angin"), .1, 1)[:int(2*SR)], st["S20"]+.1, -20)
# ===== 6. Penutup =====
for i in range(3): put(koin(), st["S21"]+.08+i*.17, -17, [-.1, .1, .3][i])
lagu(st["S21"]+.9, [1, 0, 2, 0], .8, -20); put(sfx("kertas"), say("S21", 1)["mulai"]+.05, -18, .4); bed("drone", say("S21", 1)["mulai"], en["S21"], -23, .8, .4, 0, 900)
put(sfx("kertas"), st["S22"]+.1, -17); bed("piano", st["S22"], en["S22"]+.1, -16, .4, .2); lagu(st["S22"]+.4, [2, 3, 4, 3, 2, 1], .7, -20)
bed("angin", st["S23"], CUT, -20, .4, .01); bed("jangkrik", st["S23"], st["S23"]+1.3, -25, .1, .05); put(kunti(), say("S23")["selesai"]-.25, -9, .5); put(reverb(speed(sfx("papan")[:int(.8*SR)], 1.3), 1.2, .4), st["S23"]+1.35, -13, .5)
put(sfx("kertas"), st["S24"]+.1, -14); bed("dengung", st["S24"], CUT, -18, .8, .004); bed("napas", st["S24"], CUT, -18, .1, .004, 0, 2600)
e = say("S24")["selesai"]
for i in range(4): put(jantung(), st["S24"]+.3+i*.85, -8)
put(kunti(1.0, .35), e+.15, -7, -.1); r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), (CUT-e)*SR)); put(r[-k:], CUT-k/SR, -10)
put(gong(54), st["S25"]+.05, -7); put(sfx("kertas"), st["S25"]+.1, -13); bed("jangkrik", st["S25"]+.4, TOTAL, -28, .6, 1)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(L2-.12, .12), (Z15-.3, .33), (CUT, st["S25"]-CUT)]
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
