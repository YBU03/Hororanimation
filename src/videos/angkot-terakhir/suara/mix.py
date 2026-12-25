#!/usr/bin/env python3
"""Desain suara Angkot Terakhir: vokal.wav + efek -> public/audio/angkot-terakhir/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "angkot-terakhir")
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
def daun(): # gemeresik daun kering
    n = int(1.3*SR); y = np.zeros(n, np.float32)
    for _ in range(70):
        i = int(rng.uniform(0, .9)**1.3*n*.9); m = int(rng.uniform(.004, .02)*SR); y[i:i+m] += (filt(rng.standard_normal(max(m, 400)), 1800, 9000)[:m]*np.linspace(1, 0, m)*rng.uniform(.2, 1)).astype(np.float32)[:len(y[i:i+m])]
    return y/np.abs(y).max()
def sobek(): # kertas disobek
    n = int(.55*SR); t = np.arange(n)/SR; y = filt(rng.standard_normal(n), 900, 9500)*(.35+.65*(rng.random(n//220+1).repeat(220)[:n]))*np.minimum(1, t/.05)*np.minimum(1, (.55-t)/.1); return (y/np.abs(y).max()).astype(np.float32)
def mesin(d, f0=43, k=1.0): # mesin angkot tua, dari dalam
    t = np.arange(int(d*SR))/SR; f = f0*(1+.05*np.sin(2*np.pi*.31*t)+.03*np.sin(2*np.pi*.83*t)); p = np.cumsum(f)/SR
    y = sum(np.sin(2*np.pi*p*h+h)/h**.8 for h in (1, 2, 3, 4, 6, 9))+.5*filt(rng.standard_normal(len(t)), 40, 700)*3*(.7+.3*np.sin(2*np.pi*p*.5)); y = filt(y.astype(np.float32), 35, 900*k); return y/np.abs(y).max()
def nadaibu(): # nada dering lembut dua nada
    return reverb(np.concatenate([(nada(f, .5)*.6)[:int(.16*SR)] for f in (988, 1319, 1175, 1568)]), .5, .2)
def sambung(): n = int(1.0*SR); t = np.arange(n)/SR; return env((np.sin(2*np.pi*425*t)*.6).astype(np.float32), .01, .02) # tuut
def geser(): # pintu geser angkot
    n = int(.85*SR); t = np.arange(n)/SR; y = filt(rng.standard_normal(n), 180, 2600)*(.4+.6*t/.85)*(.7+.3*np.sign(np.sin(2*np.pi*31*t))); y = np.concatenate([y/np.abs(y).max()*.6, ketuk(.7)[:int(.5*SR)]*1.0]); return y.astype(np.float32)
def lewat(d=2.0): # angkot melintas
    y = mesin(d, 52, 1.6); t = np.arange(len(y))/SR; return y*np.exp(-((t-d*.45)/(d*.24))**2)
C1 = say("S01", 1)["mulai"]-.1; RM = say("S06", 1)["mulai"]-.1; M7 = say("S07")["selesai"]-.1; K11 = say("S11", 1)["selesai"]-.55; PT = say("S15")["mulai"]-.2; TG = say("S16")["mulai"]+.75; TL = say("S18")["mulai"]+1.4; H22 = st["S22"]+1.75; CUT = en["S22"]-.32

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Ibu": w = telepon(y)*1.3
    elif k == "Ibu Dimas": w = telepon(y)*.7+y*.55
    elif k == "Sopir": z = speed(y, .92); w = reverb(filt(z, 40, 5000), 1.5, .2)*1.35; q = filt(speed(y, .5)[:len(z)], 30, 500); w[:len(q)] += q*.35
    elif k == "Dimas": w = reverb(filt(y, 80, 8000), 1.9, .24)*1.25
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


# ===== 1. Tujuh panggilan =====
bed("jangkrik", 0, st["S04"], -24, .3, .2); bed("angin", 0, st["S04"], -25, .3, .3)
for i in range(3): put(dering(), .02+i*.72, -7, .1); put(nadaibu(), .02+i*.72, -13)
put(sfx("klik"), C1, -5); put(env(sfx("dentum"), .01, 1.2), C1, -9); put(ketuk(.8), st["S02"]+.02, -14)
put(beduk(), st["S03"]+.1, -11, .4); put(beduk(), st["S03"]+1.2, -14, .4); m = mesin(2.6, 46, 1.2); put(m*np.linspace(.02, 1, len(m))**1.6, en["S03"]-2.6, -8); put(ketuk(.8), en["S03"]-.12, -9)
# ===== 2. Di dalam angkot =====
for a, b, f, g in ((st["S04"], M7, 43, -15), (M7+.9, st["S09"], 47, -15), (st["S10"], K11, 45, -16), (st["S12"], st["S14"], 51, -15)): put(env(mesin(b-a, f), .25, .05), a, g)
bed("drone", st["S04"], M7, -22, .6, .02, 0, 800)
for i in range(9): put(dering(), st["S05"]+.05+i*.42, -11-(i > 7)*3, [-.7, 0, .7][i % 3])
for i in range(4): put(dering(), st["S06"]+i*.55, -10)
put(sfx("hentak2"), RM, -9); put(env(sfx("dentum"), .01, 1.4), RM, -8); put(jantung(), en["S06"]-.55, -8)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.5*SR)); put(r[-k:], M7-k/SR, -14)
put(sfx("hentak1"), M7, -5); put(env(sfx("dentum"), .01, 1.4), M7, -6); put(env(sfx("paduan"), .05, .4)[:int(.9*SR)], M7, -15)
for i in range(3): put(ketuk(1.4), st["S08"]+.02+i*.2, -11, .3)
put(lewat(2.4), st["S09"], -7, -.1); put(env(sfx("whoosh"), .01, .2), st["S09"]+.7, -13, .3); put(env(sfx("desir-gelap"), .05, .5), st["S09"]+.2, -15)
put(env(sfx("dentum"), .01, 1.4), st["S10"], -9); put(jantung(), st["S10"]+.1, -9); put(jantung(), en["S10"]-.6, -8)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 2.0*SR)); put(r[-k:], K11-k/SR, -13)
put(sfx("hentak1"), K11, -4); put(env(sfx("dentum"), .01, 1.6), K11, -5); put(env(mesin(en["S11"]-K11, 64, 1.5), .02, .02), K11, -12)
# ===== 3. Satu persen =====
for i in range(5): put(dering(), st["S12"]+.1+i*.75, -11); put(nadaibu(), st["S12"]+.1+i*.75, -15)
put(reverb(nada(1760, .2)*.6, .4, .2), say("S12", 1)["mulai"]-.12, -15); put(sfx("klik"), st["S13"]+.05, -8)
for i in range(3): put(jantung(), st["S13"]+.3+i*.8, -9)
put(env(sfx("dentum"), .02, 1), st["S13"]+1.05, -10); bed("piano", st["S14"], st["S15"]+.3, -15, .4, .6); bed("jangkrik", st["S14"], en["S14"], -27, .2, .2)
bed("jangkrik", st["S15"], st["S16"], -24, .3, .1); put(geser(), PT, -5, .1); put(jantung(), st["S16"]+.1, -9)
put(sfx("hentak1"), TG, -5); put(env(sfx("dentum"), .01, 1.4), TG, -6); put(env(sfx("desir-gelap"), .02, .5), TG, -11)
bed("piano", st["S17"], st["S18"]+.3, -16, .8, .6); lagu(st["S17"]+.2, [3, 2, 1], 1.0, -21); bed("napas", st["S17"], en["S17"], -23, .3, .4, 0, 2400)
# ===== 4. Telepon untuk Dimas =====
bed("jangkrik", st["S18"], st["S22"], -28, .8, .5)
for o in (.0, 1.35): put(filt(sambung(), 300, 2600), TL+.15+o, -17)
put(sfx("klik"), st["S19"]+.12, -8); bed("piano", st["S19"]+.3, st["S22"], -13, .8, .8); lagu(st["S19"]+.6, [4, 3, 1, 0], 1.3, -21); lagu(st["S21"]+.2, [0, 2, 3, 4], 1.05, -19)
for i in range(9): put(sfx("detak")[:int(.25*SR)], st["S20"]+.2+i*.5, -17, -.4)
put(env(sfx("desir-gelap"), .3, .8), st["S21"]+1.4, -20, .5)
put(lewat(2.0), st["S22"], -7); bed("angin", st["S22"], H22, -22, .2, .05); put(env(mesin(CUT-H22, 41), .05, .01), H22, -15)
for i in range(3): put(dering(), H22+.35+i*.6, -5)
put(env(sfx("dentum"), .01, 1.4), H22+.35, -8); r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), 1.5*SR)); put(r[-k:], CUT-k/SR, -12)
put(gong(54), st["S23"]+.05, -7); put(sfx("kertas"), st["S23"]+.1, -13); bed("jangkrik", st["S23"]+.4, TOTAL, -27, .6, 1.1); lagu(st["S23"]+.9, [0, 2, 1, 0], .6, -18)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(CUT, st["S23"]-CUT)]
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
