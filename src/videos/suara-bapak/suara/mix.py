#!/usr/bin/env python3
"""Desain suara Suara Bapak: vokal.wav + efek -> public/audio/suara-bapak/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "suara-bapak")
D = json.load(open(os.path.join(V, "data", "timing.json"))); TOTAL = D["total"]; N = int(TOTAL*SR)
st = {s["id"]: s["mulai"] for s in D["shots"]}; en = {s["id"]: s["selesai"] for s in D["shots"]}
say = lambda s, k=0: [x for x in D["baris"] if x["shot"] == s][k]
vo = load(os.path.join(B, "vokal.wav"))[:N]; vo = np.pad(vo, (0, N-len(vo))); db = lambda g: 10**(g/20)
def ketuk(p=1.0):
    n = int(.35*SR); t = np.arange(n)/SR; y = np.sin(2*np.pi*118*p*t)*np.exp(-t*26)+.6*np.sin(2*np.pi*241*p*t)*np.exp(-t*40)+.5*filt(rng.standard_normal(n), 300, 2200)*np.exp(-t*90); return reverb((y/np.abs(y).max()).astype(np.float32), .9, .3, 2500)
def listrik():
    n = int(.09*SR); t = np.arange(n)/SR; return (filt(rng.standard_normal(n), 1800, 9000)*np.exp(-t*60)*2).astype(np.float32)

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
def geser(y, r): # turunkan nada tanpa mengubah panjang (tumpang-tindih sederhana)
    w = int(.05*SR); h = w//2; win = np.hanning(w); o = np.zeros(len(y)+w); z = speed(y, r); z = np.pad(z, (0, w*2))
    for i in range(0, len(y)-w, h):
        j = int(i/r); o[i:i+w] += z[j:j+w]*win if j+w <= len(z) else 0
    return o[:len(y)].astype(np.float32)
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]
    if s == "S06": w = reverb(filt(y, 90, 7000), 1.3, .22)
    elif s == "S10": w = reverb(y, 1.6, .2)
    elif s == "S14" and x["tokoh"] == "Bapak": w = reverb(filt(y, 120, 9000), 1.0, .12)*1.15
    elif s == "S16": w = reverb((y+.25*geser(y, .74))*1.05, 1.2, .14)
    elif s == "S20" and x["tokoh"] == "Bapak": w = reverb(filt(y, 80, 7000), 2.2, .32)
    elif s == "S26": w = reverb(filt(y, 60, 1500)*1.35, 1.1, .22)
    if w is not None: dry[a:b] = 0; m = min(len(w), N-a); voc[a:a+m] += w[:m, None]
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
bed("api", 0, en["S01"], -25, .1, .3); bed("dengung", 0, en["S02"], -23, 1.2, .3)
for i in range(4): put(reverb(sfx("detak")[:int(.3*SR)], 1, .4, 3000), .3+i*.95, -15, .3)
put(env(sfx("desir-gelap"), .4, .5), en["S01"]-.9, -20)
bed("angin", st["S02"], en["S04"], -21, .4, .6)
jauh = load(os.path.join(B, "dialog", "pn1.wav")); i0 = np.where(np.abs(jauh) > .03)[0][0]; jauh = env(jauh[i0:i0+int(.62*SR)], .02, .1)
put(reverb(filt(jauh, 250, 1900), 3.2, 1.1, 2200), en["S02"]-.95, -17, .7)
put(jantung(), en["S02"]-.7, -9)
# ===== 2. Kesorean =====
put(gong(58), st["S03"]+.08, -8); put(sfx("kertas"), st["S03"]+.12, -14); put(reverb(sfx("gagak")[:int(1.6*SR)], 2.4, .8, 2500), st["S03"]+1.1, -20, .6)
bed("langkah-pelan", st["S04"], en["S04"]-.1, -16, .1, .2, 0, 1600); bed("jangkrik", st["S04"], en["S04"]+.2, -25, 1, .4); put(sfx("klik"), st["S04"]+1.5, -13, .2)
bed("api", st["S05"], en["S06"], -17, .2, .3); bed("jangkrik", st["S05"], en["S06"], -29); lagu(st["S05"]+.15, [2, 3, 4, 3, 2, 1, 2], .6, -20)
bed("drone", st["S06"]+1.6, en["S06"]+.4, -23, 1.6, .3, 0, 900)
for o in (.3, .42, .6, .7, .98): put(listrik(), st["S07"]+o, -12, .1)
put(env(sfx("dentum"), .01, .7)[:int(.9*SR)], st["S07"]+1.02, -13); put(ketuk(1.6), st["S07"]+.66, -20)
bed("angin-kencang", st["S08"], st["S14"]+1.6, -25, .8, .5); bed("jangkrik", st["S07"], st["S07"]+1.0, -25, .1, .02)
bed("langkah", st["S08"], en["S08"], -18, .1, .3, 0, 1300, .8); bed("napas", st["S08"], en["S08"]+.2, -19, .3, .4, 0, 2800)
put(reverb(speed(sfx("papan")[:int(.5*SR)], 1.3), 1.4, .5), st["S08"]+1.6, -17, -.7)
# ===== 3. Panggilan =====
on = say("S09")["selesai"]-.75; put(env(sfx("dentum"), .01, 1.8), on, -9); bed("dengung", on, say("S14", 1)["mulai"]-.55, -21, .5, .04)
put(env(sfx("desir-gelap"), .2, .6), st["S10"]+.05, -18, -.4); bed("api", st["S10"], en["S13"], -28)
for k, s in enumerate((st["S11"]+.08, say("S11", 1)["mulai"]-.08, say("S11", 2)["mulai"]-.08)): put(jantung(), s, -9); put(sfx("hentak2"), s, -18-k)
bed("piano", st["S12"], en["S12"]+.4, -18, .3, .8); bed("napas", say("S12", 1)["selesai"]-.1, en["S13"], -21, .2, .3, 0, 2600)
put(sfx("langkah")[:int(.5*SR)], st["S13"]+.4, -10, -.3)
for i in range(6): put(reverb(batu(1.5+i*.12), 1.6+i*.3, .3+i*.12), st["S13"]+.6+i*.21, -12-i*2.4, .1+.08*i)
# ===== 4. Dua suara =====
n0 = say("S14", 1)["mulai"]                                              # semua bunyi putus sebelum "Nang"
put(filt(nada(50, 1.6), 30, 160)*np.hanning(int(1.6*SR)), n0-.1, -20); put(jantung(), say("S14", 1)["selesai"]+.05, -6)
bed("dengung", st["S15"], en["S15"], -20, .5, .05); bed("drone", st["S15"], en["S15"], -22, .8, .05, 0, 1100); put(jantung(), st["S15"]+1.4, -10)
put(sfx("hentak1"), st["S16"]+.06, -7); put(env(sfx("dentum"), .01, 1.5), st["S16"]+.08, -7); put(env(sfx("desir-gelap"), .02, .4), st["S16"]+.02, -10)
bed("angin-kencang", st["S16"], en["S16"], -16, .05, .05); put(sfx("glitch")[:int(.35*SR)], st["S16"]+1.55, -14)
r = env(filt(sfx("riser"), 0, 3500), .3, .03); k = int(min(len(r), 2.4*SR)); put(r[-k:], en["S16"]-k/SR, -15)
for i in range(4): put(jantung(), st["S17"]+.25+i*1.25, -8-i*1.5)
u = say("S17", 1)["mulai"]
for i in range(4): put(sfx("kertas"), u+.25+i*.48, -13, [-.6, .6, -.5, .5][i])
bed("drone", st["S17"], en["S17"], -24, .5, .4, 0, 800)
lagu(st["S18"]+.02, [2, 4, 3, 4], .5, -15, 4200); bed("burung-pagi", st["S18"], en["S18"], -21, .2, .4); put(sfx("kertas"), st["S18"]+.72, -14)
# ===== 5. Duduk =====
bed("angin-kencang", st["S19"], en["S19"]+.3, -18, .2, .6); bed("dengung", st["S19"], en["S19"]+.4, -20, .3, .6)
for i in range(6): put(reverb(sfx("langkah")[:int(.32*SR)], 1.2, .4, 2000), st["S19"]+.15+i*.44, -13, float(np.cos(i*.93+2.6)))
bed("napas", st["S19"], en["S19"], -18, .2, .4, 0, 1200, .75)
put(env(filt(sfx("kertas"), 0, 2600), .05, .2), st["S20"]+.5, -13); put(env(filt(speed(sfx("kertas"), .7), 0, 1800), .05, .2), st["S20"]+1.0, -13)
lagu(st["S20"]+.3, [4, 2, 1, 2, 0], 1.0, -19); bed("paduan", st["S20"], en["S20"]+.2, -24, 1.4, 1.2, 0, 2600)
# ===== 6. Pagi =====
bed("burung-pagi", st["S21"]+.1, en["S23"], -20, .8, .6); bed("angin", st["S21"], en["S23"]+.2, -21, .8, .5)
put(peluit(), st["S21"]+.5, -25, -.6); bed("langkah", st["S21"]+.7, en["S21"], -20, .3, .2, 0, 1500, 1.2)
for i in range(4): put(reverb(batu(1.2+.15*i), 1.4+i*.4, .3+i*.15), st["S22"]+.7+i*.32, -11-i*2.5, .3)
put(reverb(speed(sfx("papan")[:int(1.4*SR)], .9), 1.6, .4), st["S22"]+1.0, -18, .5); put(env(sfx("dentum"), .01, 1.4), say("S22")["selesai"]+.05, -12)
bed("piano", st["S23"], en["S24"]+.1, -19, .4, .5); put(reverb(sfx("pintu")[:int(1.0*SR)], .8, .25), st["S24"]+.05, -15, .4); put(jantung(), en["S24"]-.65, -9)
# ===== 7. Ketukan =====
d = say("S25", 1)["mulai"]-.2; lagu(st["S25"], [2, 3, 4], .45, -20); bed("dengung", d, st["S27"]+3.35, -20, 1.2, .01); bed("jangkrik", d, say("S25", 1)["selesai"]-.4, -26, .3, .02)
e = say("S25", 1)["selesai"]
for i, o in enumerate((-.35, .1, .5)): put(ketuk(1-.05*i), e+o, -5+i, .05)
g = say("S26")["mulai"]+1.9; put(reverb(speed(sfx("papan")[:int(1.0*SR)], 1.2), .8, .25), g, -14, .5); put(sfx("klik"), g+.68, -9, .5)
bed("drone", st["S26"], st["S27"]+3.35, -19, 1, .01, 0, 1000); put(jantung(), st["S27"]+.1, -8); put(jantung(), st["S27"]+1.05, -7); put(jantung(), st["S27"]+1.9, -6)
p = say("S27")["selesai"]-.5; put(reverb(speed(sfx("pintu")[:int(1.8*SR)], .8), 1.0, .25)[:int((st["S27"]+3.35-p)*SR)], p, -9, .4)
r = env(filt(sfx("riser"), 0, 4500), .2, .004); k = int(min(len(r), 2.2*SR)); put(r[-k:], st["S27"]+3.35-k/SR, -11)
put(gong(54), st["S28"]+.05, -7); put(sfx("kertas"), st["S28"]+.1, -13); bed("api", st["S28"], TOTAL, -29, .3, 1)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-9))*e)[:, None]; fx *= db(1.5)
c = int((st["S27"]+3.36)*SR); c2 = int(st["S28"]*SR); fx[c:c2] = 0; a = int((say("S14", 1)["mulai"]-.5)*SR); b = int((say("S14", 1)["mulai"]-.1)*SR); fx[a:b] *= .04
act = np.abs(vo) > .02
for lbl, m in [("semua", act)]+[(s, act & (np.arange(N) >= st[s]*SR) & (np.arange(N) < en[s]*SR)) for s in st if any(x["shot"] == s for x in D["baris"])]:
    r_ = 20*np.log10(np.sqrt((voc[m]**2).mean())/np.sqrt((fx[m]**2).mean()+1e-9))
    if lbl == "semua" or r_ < 8: print("vokal vs efek", lbl, f"{r_:.1f} dB")
print("hening:", [round(i*.25, 2) for i in range(int(TOTAL*4)) if np.sqrt(((voc+fx)[int(i*.25*SR):int((i+1)*.25*SR)]**2).mean()) < db(-52)])
y = voc+fx; y = y/max(1, np.abs(y).max()/.98)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", "acompressor=threshold=-16dB:ratio=2:attack=10:release=150,loudnorm=I=-14.5:TP=-1.5:LRA=11,aresample=44100", os.path.join(B, "final.wav")], input=y.astype(np.float32).tobytes(), check=True)
