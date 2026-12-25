#!/usr/bin/env python3
"""Desain suara Absen Maghrib: vokal.wav + efek -> public/audio/absen-maghrib/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "absen-maghrib")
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
G2 = say("S02", 1)["mulai"]-st["S02"]+.2; GF = say("S26")["mulai"]-st["S26"]+1.65; CUT = en["S26"]-.29; OFF = say("S20")["selesai"]-.35

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if s == "S07": w = reverb(y, 1.1, .16)
    elif s == "S08": w = reverb(sengau(y), 2.0, .4)*1.2; pan = .35
    elif s == "S14": w = reverb(y, 1.0, .14, 3000)
    elif s in ("S15", "S17"): w = reverb(filt(y, 70, 3800), .7, .1)
    elif s == "S22": w = y*1.15
    elif s == "S24": w = reverb(y, 1.0, .12)
    elif s == "S25": w = reverb(filt(y, 70, 9000), 1.8, .3)*1.15; pan = .4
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
bed("jangkrik", 0, st["S02"]+.3, -23, .2, .4); bed("angin", 0, en["S01"], -25, .4, .4); bed("dengung", 1.2, en["S02"], -22, 1.6, .02)
put(beduk(), .05, -7, -.3); put(beduk(), 2.6, -13, -.3); bed("langkah-pelan", .3, en["S01"]-.3, -21, .3, .3, 0, 1500)
for o in (.5, .36, .2): put(listrik(), en["S01"]-o, -13)
bed(derau(3), st["S02"], st["S02"]+G2, -27, .05, .01); put(filt(sfx("kertas"), 0, 2500), say("S02")["mulai"]+.7, -17)
g = st["S02"]+G2+.1; put(listrik(), g-.1, -9); put(sfx("hentak1"), g, -7); put(env(sfx("dentum"), .01, 1.6), g, -6); put(env(sfx("desir-gelap"), .01, .5), g, -11); put(jantung(), g+.85, -8)
# ===== 2. Kelayaban =====
put(sfx("kertas"), st["S03"]+.12, -14); lagu(st["S03"]+.1, [2, 4, 3, 2], .5, -18); bed("burung", st["S03"], en["S03"], -25, .2, .4); bed("langkah-pelan", st["S03"]+.3, en["S03"], -18, .1, .2, 0, 1700)
bed("langkah", st["S04"], en["S04"], -20, .1, .3, 0, 1500); bed("angin", st["S04"], en["S06"]+.2, -21, .5, .5); bed("jangkrik", st["S04"]+.8, en["S07"]-1.5, -24, 1, .4)
for o, p in ((.9, -.7), (2.5, .7)): put(reverb(speed(sfx("papan")[:int(.7*SR)], 1.25), 1.2, .4), st["S04"]+o, -18, p)
put(beduk(), st["S05"]+.02, -8, .6); put(beduk(), st["S05"]+.75, -11, .6); put(beduk(), st["S05"]+1.35, -14, .6)
put(sfx("notif"), say("S05", 1)["mulai"]-.2, -22); put(reverb(sfx("papan")[:int(.35*SR)], 1.4, .5), en["S05"]-.75, -13, .7); put(jantung(), en["S05"]-.55, -11)
# ===== 3. Absen =====
bed(derau(4)[::1], st["S06"], st["S07"]+.05, -28, .3, .1, 300); put(sfx("klik"), st["S06"]+.05, -10, .3); put(env(nada(1180, .5), .05, .4), st["S06"]+.12, -27, .4); bed("drone", st["S06"]+.8, en["S07"], -24, 1.5, .2, 0, 900)
put(sfx("kertas"), st["S07"]+.02, -15); h = say("S08")["selesai"]
put(jantung(), h+.15, -6); put(env(sfx("desir-gelap"), .2, .5), h+.1, -19, .6); bed("dengung", h+.2, st["S10"], -21, .5, .2)
for i in range(3): put(jantung(), st["S09"]+.15+i*1.1, -8)
bed("napas", st["S09"], en["S09"], -20, .3, .3, 0, 2600); bed("langkah-pelan", say("S09", 1)["mulai"], en["S09"], -22, .1, .3, 0, 1300)
c = say("S10")["mulai"]+1.45; bed(speed(sfx("langkah"), 1.7), st["S10"], c, -13, .02, .02, 0, 2400); put(sfx("whoosh"), st["S10"]+.45, -15); bed("angin-kencang", st["S10"], c, -21, .1, .05)
put(jantung(), c+.1, -7); put(jantung(), c+.85, -8); bed("napas", c, en["S10"], -17, .05, .1, 0, 2200)
bed(derau(4), st["S11"], say("S12", 1)["mulai"]-.35, -29, .3, .02); bed("dengung", st["S11"], say("S12")["selesai"]+.2, -20, .6, .02); bed("drone", st["S11"], say("S12")["selesai"]+.2, -23, 1.6, .02, 0, 900)
tn = say("S12", 1)["mulai"]-.25; put(reverb(speed(sfx("papan")[:int(1.0*SR)], .8), 1, .3), st["S12"]+.25, -13); put(listrik(), tn-.1, -9); put(sfx("hentak2"), tn, -10); put(jantung(), tn+.5, -8)
s = say("S12", 2)["mulai"]; put(listrik(), s+.03, -8); put(env(sfx("dentum"), .01, 1.6), s+.12, -7); r = env(filt(sfx("riser"), 0, 4000), .3, .01); k = int(min(len(r), 1.7*SR)); put(r[-k:], en["S12"]-k/SR, -13); put(env(speed(sfx("papan")[:int(1.6*SR)], .55), .05, .2), s+.3, -14)
# ===== 4. Pulang =====
c = say("S13", 1)["mulai"]-.15; bed(speed(sfx("langkah"), 1.8), st["S13"], c, -12, .02, .02, 0, 2400); bed("angin-kencang", st["S13"], c+.2, -18, .05, .3); put(sfx("hentak1"), st["S13"]+.02, -13)
for i in range(5): put(ketuk(1.5+.1*(i % 2)), c+.38+i*.16, -11, .2); put(sfx("klik"), c+.4+i*.16, -13, .2)
for i in range(5): put(ketuk(.95+.07*(i % 2)), st["S14"]+.03+i*.5, -7, .4)
bed("jangkrik", c, en["S14"], -27); bed("drone", st["S14"], en["S15"], -22, .6, .2, 0, 1000); bed("napas", st["S14"], en["S14"], -22, .1, .1)
for i in range(3): put(reverb(sfx("detak")[:int(.3*SR)], .8, .3, 3000), st["S15"]+.1+i*.95, -15, -.4)
put(env(sfx("dentum"), .05, 1.2), say("S15")["selesai"]-.6, -11); put(jantung(), say("S15")["selesai"]+.1, -7)
lagu(st["S16"], [1, 2, 0], .7, -21); z = say("S16")["mulai"]+1.9
for o in (.5, 1.5): put(piring(), st["S16"]+o, -24, .3)
put(env(sfx("desir-gelap"), .05, .5), z, -13); bed("dengung", z, en["S17"], -20, .1, .4); put(jantung(), z+.15, -7); put(jantung(), z+1.2, -8)
bed("piano", st["S17"], en["S18"], -19, .3, .6)
u = say("S18", 1)["mulai"]+.4
for i in range(4): put(sfx("kertas"), u+i*.5, -11, [-.6, .6, -.5, .5][i]); put(ketuk(.8), u+i*.5, -17)
for i in range(4): put(jantung(), st["S18"]+.15+i*1.3, -8)
bed("angin", st["S18"], en["S19"], -23); bed("paduan", st["S19"], OFF, -17, 1.6, .02, 0, 3400); lagu(st["S19"]+.2, [0, 1, 2, 3, 4, 3, 4], .56, -17); bed("glitch", st["S19"]+.6, en["S19"]-.5, -29, .5, .8, 400, 3000)
for i in range(4): put(listrik(), st["S20"]+.12+i*.17, -11)
put(sfx("klik"), OFF-.02, -6); k = say("S20", 1)["mulai"]-.15; put(sfx("klik"), k, -8)
for i in range(3): put(env(filt(speed(sfx("papan")[:int(.8*SR)], 1.5), 300, 4000), .1, .2), k+.15+i*.65, -20-i*2, [-.4, .4, -.3][i])
lagu(k+.3, [2, 3], .7, -20)
# ===== 5. Absen lagi =====
lagu(st["S21"], [2, 3, 4, 3, 4, 2, 3, 4], .62, -17, 4000); bed("jangkrik", st["S21"], en["S23"], -28, .5, .5); put(sfx("kertas"), st["S21"]+.9, -19)
put(sfx("kertas"), st["S22"]+.02, -22); bed("piano", st["S23"], en["S23"]+.1, -20, .3, .3); bed(derau(4), say("S23")["mulai"]+.9, say("S24")["selesai"]+.05, -30, .6, .02)
e = say("S24")["selesai"]; bed(derau(3), e+.35, en["S24"], -25, .02, .02)
for o in (.38, .6, .85): put(listrik(), e+o, -12)
put(env(sfx("dentum"), .3, .4), e+.6, -11); put(jantung(), e+.5, -8)
a = say("S25")["mulai"]+.32; put(sfx("hentak2"), a, -9); put(env(sfx("dentum"), .01, 1.2), a+.02, -8); bed("drone", a, st["S26"]+GF-.12, -21, .3, .02, 0, 1000); put(jantung(), a+.75, -7)
put(jantung(), st["S26"]+.3, -8); put(jantung(), st["S26"]+1.15, -7); bed(derau(3), st["S26"], st["S26"]+GF-.12, -29, .1, .01)
f = st["S26"]+GF; put(listrik(), f-.1, -8); put(sfx("hentak1"), f, -5); put(env(sfx("dentum"), .01, 1.5), f, -6); put(env(sfx("desir-gelap"), .01, .1), f, -9); bed("angin-kencang", f, CUT, -15, .02, .01)
r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), (CUT-f)*SR)); put(r[-k:], CUT-k/SR, -9)
put(gong(54), st["S27"]+.05, -7); put(sfx("kertas"), st["S27"]+.1, -13); bed("jangkrik", st["S27"]+.4, TOTAL, -29, .6, 1)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-9))*e)[:, None]; fx *= db(1.5)
hening = [(st["S02"]+G2, .1), (say("S12", 1)["selesai"]+.02, .4), (OFF, say("S20", 1)["mulai"]-.17-OFF), (say("S24")["selesai"]+.05, .3), (st["S26"]+GF-.12, .1), (CUT, st["S27"]-CUT)]
for a, d in hening: fx[int(a*SR):int((a+d)*SR)] *= .03
act = np.abs(vo) > .02
for lbl, m in [("semua", act)]+[(s, act & (np.arange(N) >= st[s]*SR) & (np.arange(N) < en[s]*SR)) for s in st if any(x["shot"] == s for x in D["baris"])]:
    r_ = 20*np.log10(np.sqrt((voc[m]**2).mean())/np.sqrt((fx[m]**2).mean()+1e-9))
    if lbl == "semua" or r_ < 8: print("vokal vs efek", lbl, f"{r_:.1f} dB")
print("hening:", [round(i*.25, 2) for i in range(int(TOTAL*4)) if np.sqrt(((voc+fx)[int(i*.25*SR):int((i+1)*.25*SR)]**2).mean()) < db(-52)])
y = voc+fx; y = y/max(1, np.abs(y).max()/.98)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", "acompressor=threshold=-16dB:ratio=2:attack=10:release=150,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=44100", os.path.join(B, "final.wav")], input=y.astype(np.float32).tobytes(), check=True)
