#!/usr/bin/env python3
"""Desain suara Warung Tengah Alas episode 3: vokal.wav + efek -> public/audio/warung-alas-3/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "warung-alas-3")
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
def dering(): # telepon bergetar di meja kayu
    n = int(.55*SR); t = np.arange(n)/SR; y = np.sign(np.sin(2*np.pi*78*t))*(.7+.3*np.sin(2*np.pi*13*t)); return env(filt(y.astype(np.float32), 60, 900), .02, .05)
def telepon(y): return np.tanh(filt(y, 380, 3200)*2.2)*.6
def koreki(): # gesekan korek lalu nyala
    n = int(.9*SR); t = np.arange(n)/SR; y = filt(rng.standard_normal(n), 1500, 9000)*(np.exp(-((t-.12)/.07)**2)+.8*np.exp(-np.maximum(0, t-.22)*6)*(t > .22)); return (y/np.abs(y).max()).astype(np.float32)
LP = say("S06", 1)["mulai"]-.15; U15 = [say("S15")["mulai"]+.4, say("S15", 1)["mulai"]+.25, say("S15", 2)["mulai"]+.3]; J = say("S16")["mulai"]+.95; g17 = say("S17")["mulai"]; H19 = say("S19")["mulai"]+.85; PD = say("S21")["mulai"]+1.25; KR = st["S24"]+.35; CUT = en["S24"]-.3

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Genderuwo": z = speed(y, .9); w = reverb(filt(z, 40, 5200), 1.5, .16)*1.45; z = filt(speed(y, .5)[:len(z)], 30, 500); w[:len(z)] += z*.5
    elif k == "Tetangga": w = telepon(y)*1.35
    elif k == "Bagas": w = y*1.2
    elif k == "Mbah Karso": w = reverb(filt(y, 60, 9000), 2.0, .22)*1.2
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


# ===== 1. Tamu besar =====
put(lompat(.55), .02, -4); put(env(sfx("dentum"), .01, 1.4), .02, -6); put(gelasgetar(), .08, -16); put(geram(2.6), .5, -12); bed("api", 0, en["S02"], -22, .1, .4, 200, 8000); bed("drone", 0, en["S06"], -21, .5, .8, 0, 900)
put(lompat(.6), st["S02"]+.15, -7); put(gelasgetar(), st["S02"]+.2, -18); put(geram(1.6), say("S02")["selesai"]-.5, -9); put(jantung(), st["S02"]+1.0, -8); put(jantung(), st["S02"]+1.85, -8)
for o in (.15, .75, 1.35): put(reverb(sfx("papan")[:int(.4*SR)], .7, .2), st["S03"]+o, -14); put(ketuk(.9), st["S03"]+o+.18, -11, .2)
bed(speed(sfx("langkah"), 1.3), say("S03")["selesai"]-1.0, en["S03"], -16, .05, .1, 0, 2200)
put(lompat(.6), st["S04"]+.45, -5); put(env(sfx("dentum"), .01, 1), st["S04"]+.45, -8)
for o, p in ((.55, .6), (1.5, .75), (2.4, .55)): put(reverb(speed(sfx("papan")[:int(.9*SR)], p), .9, .25), st["S04"]+o, -11, .1)
put(jantung(), st["S05"]+.05, -8); put(geram(.6), st["S05"]+.02, -14); put(jantung(), en["S05"]-.55, -8)
put(tuang(1.2), st["S06"]+.6, -13); put(lompat(.9), st["S06"]+1.55, -14); put(ketuk(.9), LP-.1, -13)
put(env(sfx("desir-gelap"), .05, .5), LP+.1, -16); bed("jangkrik", LP+.6, J, -25, 1.2, .01); bed("burung-pagi", LP+1, en["S10"], -28, 1, .6)
# ===== 2. Uang =====
lagu(st["S07"]+.1, [2, 3, 4], .8, -20); put(filt(sfx("kertas"), 300, 9000), st["S07"]+.3, -14); put(sfx("kertas"), st["S09"]+.02, -13); put(jantung(), say("S08")["selesai"]-.1, -10); put(env(sfx("dentum"), .02, 1), say("S09")["selesai"]-.3, -14)
put(koin(), st["S10"]+.85, -14, .3); put(koin(), st["S10"]+1.0, -16, .3); lagu(st["S10"]+.1, [3, 4, 3], .7, -21)
for i in range(3): put(dering(), st["S11"]+i*1.25, -11, .1); put(reverb(nada(880, .5)*.5+nada(1108, .5)*.4, .5, .2)[:int(.6*SR)], st["S11"]+i*1.25, -24, .1)
put(sfx("klik"), st["S12"]+.02, -12); bed("piano", st["S12"]+1.6, en["S13"], -18, .8, .6)
# ===== 3. Cuma pinjam =====
for i in range(9): put(reverb(sfx("detak")[:int(.25*SR)], .6, .25, 3000), st["S13"]+.1+i*.5, -14-(i > 6)*2, -.3)
for i in range(4): put(jantung(), st["S13"]+.6+i*.95, -10+i*.5)
bed("dengung", st["S13"], J, -23, 3, .01); bed("napas", st["S14"], en["S14"], -20, .1, .2, 0, 2600)
for i, x in enumerate(U15): put(filt(sfx("kertas"), 300, 9000), x, -9-(i < 2)*2, .2); put(jantung(), x+.35, -8)
put(sfx("kertas"), U15[2]+.2, -10, -.3); put(env(sfx("dentum"), .02, 1), U15[2]+.3, -9)
for x in np.arange(st["S16"]+.05, J, .5): put(reverb(sfx("detak")[:int(.25*SR)], .8, .3, 4000), x, -8)
put(sfx("klik"), J, -8); put(env(sfx("dentum"), .01, 1.4), J+.02, -9); put(jantung(), en["S16"]-.6, -7)
bed("drone", st["S17"], H19-.12, -20, .5, .01, 0, 900); bed("paduan", st["S17"], H19-.12, -21, 1.5, .01, 0, 1800)
for i, o in enumerate((.5, 1.0, 1.5, 1.95, 2.4)): put(listrik(), g17+o-.1, -10); put(lompat(1-.06*i), g17+o, -11, [-.6, -.3, .1, .4, .6][i])
put(lompat(.9), st["S18"]+.03, -12); put(kunti(1.1, .6)[:int(1.6*SR)], say("S18", 1)["mulai"]-.1, -16, .2); put(env(sfx("desir-gelap"), .02, .5), say("S18", 2)["mulai"]-.12, -13)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 2.0*SR)); put(r[-k:], H19-.12-k/SR, -13)
put(listrik(), H19-.1, -9); put(sfx("hentak1"), H19, -4); put(env(sfx("dentum"), .01, 1.6), H19, -5); put(sfx("hentak2"), H19+.03, -9); put(kunti(1.0, .6), H19+.35, -13, -.2); put(geram(1.8), H19+.3, -12, .2)
# ===== 4. Gelap =====
bed("piano", st["S20"], en["S20"], -19, .5, .4); bed("dengung", st["S20"], PD, -23, .6, .02)
for i in range(4): put(jantung(), st["S20"]+.2+i*1.05, -10)
for i in range(6): put(listrik(), st["S21"]+.1+i*.25, -13)
put(padam(), PD, -7); put(sfx("klik"), PD, -6); put(env(sfx("dentum"), .01, 1.6), PD+.05, -8); bed("napas", PD+.4, st["S23"], -16, .4, .3, 0, 2600)
for i in range(8): put(tetes(.6), st["S22"]+.35+i*.27, -22, [-.7, .5, .3, .7, -.5, .1, .5, -.2][i])
for i in range(4): put(jantung(), st["S22"]+.2+i*1.1, -8)
bed("angin", st["S22"], CUT, -24, .4, .01); bed("drone", st["S23"], CUT, -21, 1, .01, 0, 800); put(jantung(), say("S23")["selesai"]+.05, -7)
put(koreki(), KR-.22, -7, .2); bed("api", KR+.2, CUT, -21, .2, .01, 300, 8000); put(sfx("hentak2"), KR+.06, -10); r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), 1.6*SR)); put(r[-k:], CUT-k/SR, -10); put(saron(sl[0]), KR+.7, -15); put(saron(sl[1]*.97), KR+1.05, -15)
put(gong(54), st["S25"]+.05, -7); put(sfx("kertas"), st["S25"]+.1, -13); bed("jangkrik", st["S25"]+.4, TOTAL, -28, .6, 1)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(J+.7, max(.05, en["S16"]-.7-J-.7)), (H19-.12, .12), (CUT, st["S25"]-CUT)]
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
