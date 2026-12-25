#!/usr/bin/env python3
"""Desain suara Warung Tengah Alas episode 4: vokal.wav + efek -> public/audio/warung-alas-4/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "warung-alas-4")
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
B3 = say("S03")["mulai"]+.85; FB = say("S05")["mulai"]+1.55; PAS = say("S07")["mulai"]+.75; DN = say("S09")["mulai"]+1.1; H11 = say("S11", 1)["selesai"]; LP = say("S14")["mulai"]+1.35; TUA = say("S18")["mulai"]+1.15; TB = say("S20", 1)["mulai"]; H21 = say("S21")["selesai"]-.5; SB = st["S22"]+1.15; CUT = en["S22"]-.42

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Mbah Karso": w = reverb(filt(y, 60, 9500), 1.4, .13)*1.2
    elif k == "Bagas Tua": w = reverb(filt(y, 60, 9500), 1.0, .08)*1.2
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


# ===== 1. Rahasia Mbah Karso =====
put(koreki(), .02, -9, .2); bed("api", .2, en["S04"], -23, .2, .5, 300, 8000); bed("drone", 0, en["S03"], -21, .5, .4, 0, 900); put(env(sfx("dentum"), .01, 1.4), .05, -8); put(jantung(), en["S01"]-.5, -9)
put(jantung(), st["S02"]+.05, -9); put(jantung(), st["S02"]+1.0, -8)
put(sfx("hentak2"), B3, -8); put(env(sfx("dentum"), .01, 1.4), B3, -7); put(jantung(), en["S03"]-.6, -8)
lagu(st["S04"]+.2, [2, 1, 0], 1.1, -20); bed("piano", st["S05"], en["S05"], -17, .5, .5); put(filt(sfx("kertas"), 300, 9000), FB+.5, -13); put(env(sfx("desir-gelap"), .1, .6), st["S05"], -18)
put(sfx("kertas"), st["S06"]+.5, -10); bed("dengung", st["S06"], PAS, -23, .5, .02); r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.8*SR)); put(r[-k:], PAS-k/SR, -14)
put(sfx("kertas"), PAS-.05, -9); put(sfx("hentak1"), PAS, -7); put(env(sfx("dentum"), .01, 1.6), PAS, -6); bed("drone", PAS+.3, en["S07"], -21, .5, .5, 0, 800)
for i in range(4): put(jantung(), PAS+1.1+i*.95, -10)
# ===== 2. Terlambat =====
for i in range(6): put(jantung(), st["S08"]+.1+i*.5, -9)
put(filt(sfx("kertas"), 300, 9000), st["S08"]+.25, -9); put(ketuk(.9), st["S08"]+.55, -10, .1)
put(daun(), DN-.1, -8); put(daun(), DN+.6, -11, .3); put(env(sfx("dentum"), .02, 1), DN, -11)
bed("piano", st["S10"], en["S12"], -17, 1.2, .8); lagu(st["S10"]+.3, [0, 2, 3], 1.2, -21)
put(env(sfx("desir-gelap"), .2, .6), say("S11")["mulai"]+.5, -14, .5); put(env(sfx("desir-gelap"), .2, .6)[::-1].copy(), say("S11", 1)["mulai"]+.4, -13, -.5); put(sfx("hentak2"), H11, -8); put(env(sfx("dentum"), .01, 1.4), H11, -7); put(jantung(), H11+.35, -9)
bed(speed(sfx("langkah"), .9), st["S12"], en["S12"]-.2, -15, .05, .8, 0, 2400); lagu(st["S12"]+.2, [4, 3, 2], .7, -17); bed("burung-pagi", st["S12"]+.3, LP, -21, .8, .01)
# ===== 3. Tidak bisa pulang =====
bed(speed(sfx("langkah"), 1.5), st["S13"], LP-.05, -13, .05, .02, 0, 2600); bed("napas", st["S13"], LP, -18, .2, .02, 0, 3000); put(env(sfx("desir-gelap"), .02, .4), st["S14"], -12); put(env(sfx("desir-gelap"), .02, .4), st["S14"]+(LP-st["S14"])*.5, -11)
put(sfx("hentak1"), LP, -6); put(env(sfx("dentum"), .01, 1.6), LP, -5); bed("dengung", LP+.1, en["S14"], -20, .2, .4)
bed("piano", st["S15"], st["S17"]+.4, -14, .6, 1); lagu(st["S15"]+.2, [4, 3, 1], 1.3, -20); lagu(st["S16"]+.2, [3, 2, 1, 0], 1.4, -20)
# ===== 4. Penjaga baru =====
bed("jangkrik", st["S17"], CUT, -25, 1, .01); bed("langkah", st["S17"], en["S17"], -18, .1, .4, 0, 2200); put(gong(66), st["S17"]+.05, -13); lagu(st["S17"]+.6, [0, 1, 3], 1.2, -20)
put(gelasgetar(), st["S18"]+.4, -20); put(env(sfx("dentum"), .01, 1.4), TUA, -6); put(saron(sl[0]), TUA, -14); bed("drone", TUA, en["S19"], -21, .3, .4, 0, 800); put(jantung(), en["S19"]-.4, -8)
bed(speed(sfx("langkah"), 1.2), st["S20"], TB-.12, -15, .05, .1, 0, 2400); put(beduk(), st["S20"]+.9, -12, .3); put(env(sfx("dentum"), .01, 1.4), TB-.1, -7); put(jantung(), say("S20", 1)["selesai"]+.05, -8)
bed("angin", st["S21"], CUT, -23, .6, .01); put(listrik(), H21, -9); put(lompat(.8), H21+.12, -8); put(kunti(1.0, .6)[:int(1.5*SR)], H21+.35, -16, -.3)
put(sfx("detak")[:int(.25*SR)], st["S22"]+.2, -16); put(sobek(), SB-.03, -5, .1); put(env(sfx("dentum"), .01, 1.4), SB+.05, -7); put(daun()*.6, SB+.8, -14)
for i in range(4): put(listrik(), CUT-.6+i*.16, -11)
put(padam(), CUT, -7); put(sfx("klik"), CUT, -6)
put(gong(54), st["S23"]+.05, -7); put(sfx("kertas"), st["S23"]+.1, -13); bed("jangkrik", st["S23"]+.4, TOTAL, -27, .6, 1.2); lagu(st["S23"]+.9, [0, 2, 1, 0], .6, -18)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(CUT+.12, st["S23"]-CUT-.12)]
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
