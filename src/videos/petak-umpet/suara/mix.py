#!/usr/bin/env python3
"""Desain suara Petak Umpet: vokal.wav + efek -> public/audio/petak-umpet/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "petak-umpet")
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
def jahit(d, r=11.0): # mesin jahit: dinamo + jarum
    n = int(d*SR); t = np.arange(n)/SR; p = (t*r) % 1; y = filt(rng.standard_normal(n), 900, 5200)*np.exp(-p*16)*.8+filt(rng.standard_normal(n), 120, 500)*np.exp(-((p+.5) % 1)*12)*1.4+.10*np.sin(2*np.pi*118*t)+.05*np.sin(2*np.pi*354*t); y = y.astype(np.float32); return y/np.abs(y).max()
def motor(d, f0=62): return filt(mesin(d, f0, 1.8), 50, 1500)
def jerit(d=1.3, f=620, k=0): # jeritan dari jauh, sintetis
    n = int(d*SR); t = np.arange(n)/SR; q = f*(1+.35*np.sin(np.pi*np.clip(t/d, 0, 1)**.6))*(1+.018*np.sin(2*np.pi*(6.3+k)*t)); p = np.cumsum(q)/SR
    y = sum(np.sin(2*np.pi*p*h)/h**.9*(1.6 if 900 < f*h < 3200 else .6) for h in range(1, 7))*(1+.35*filt(rng.standard_normal(n), 20, 90)*6); y = env(filt(np.tanh(y*.8).astype(np.float32), 450, 5200), .05, .5); y = y/np.abs(y).max(); return reverb(y, 1.8, .4)
def jatuh(): return (ketuk(.55)*1.0+env(sfx("dentum"), .005, .4)[:len(ketuk(.55))]*.5 if len(sfx("dentum")) >= len(ketuk(.55)) else ketuk(.55))
def panci(p=1.0): # panci dipukul
    return reverb(tones([523*p, 1187*p, 1843*p, 2710*p], [7, 9, 13, 18], None, .7), .7, .22)
def bambu(d=2.4): # batang bambu berderit
    n = int(d*SR); t = np.arange(n)/SR; y = np.zeros(n, np.float32)
    for x in rng.uniform(0, d-.6, 5):
        k = int(.5*SR); i = int(x*SR); u = np.arange(k)/SR; f = rng.uniform(180, 320)*(1+.3*u/.5); y[i:i+k] += (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR*.12))*rng.standard_normal(k)*np.sin(np.pi*u/.5)**2*.5).astype(np.float32)
    return reverb(filt(y, 200, 2600), .8, .25)
def lari(d, r=.24): # langkah berlari di daun kering
    y = np.zeros(int(d*SR)+SR, np.float32)
    for i in range(int(d/r)):
        z = daun()[:int(.2*SR)]; z = env(z, .004, .1); k = int((i*r)*SR); y[k:k+len(z)] += z*(1 if i % 2 else .8)
        h = env(filt(rng.standard_normal(int(.09*SR)), 50, 240), .003, .07); y[k:k+len(h)] += h/np.abs(h).max()*.6
    return y[:int(d*SR)]
def ketuks(t, g, pan=0, j=.35): [put(ketuk(1.25), t+i*j, g, pan) for i in range(3)]
MN = say("S04")["mulai"]+.45; KB = say("S05")["mulai"]+1.9; AT = say("S16", 1)["mulai"]-.15; SN = say("S19", 1)["selesai"]-.1; G1 = say("S21")["selesai"]+.05; SP = say("S24")["mulai"]-.12; TN = say("S28")["mulai"]+1.5; KP = say("S29")["mulai"]+.9; DJ = say("S31", 1)["mulai"]+.4; PB = st["S32"]+.35; KI = st["S32"]+2.2; CUT = en["S32"]-.4

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Narator": w = y*.95+reverb(filt(y, 120, 5200), .45, .5)[:len(y)]*.10+filt(y, 90, 260)*.12 # ruang kecil dan hangat, supaya tidak kering
    elif k == "Peniru": z = speed(y, .5); w = reverb(filt(y, 80, 7500), 1.7, .22)*1.15; q = filt(z[:len(y)], 40, 700); w[:len(q)] += q*.3
    elif k == "Banyu" and s == "S23": w = filt(y, 60, 2600)*.95+reverb(filt(y, 150, 3000), 1.2, .5)[:len(y)]*.2 # terhalang kaca
    elif k == "Ibu" and s == "S30": w = filt(y, 60, 1900)*1.25 # dari balik pintu
    elif k in ("Laras", "Ibu", "Banyu", "Mbah Darmi"): w = y*.95+reverb(filt(y, 120, 5000), .7, .5)[:len(y)]*.13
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


# ===== 1. Pojok kamar =====
for i in range(28): put(sfx("detak")[:int(.25*SR)], .1+i*.55, -20, -.5)
bed("jangkrik", 0, st["S07"], -27, .2, .3); bed("drone", 0, MN, -20, .5, .02, 0, 700); put(env(sfx("desir-gelap"), .2, .8), .1, -14); put(jantung(), st["S03"]+.05, -11); put(jantung(), en["S03"]-.7, -9)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.2*SR)); put(r[-k:], MN-k/SR, -14); put(sfx("hentak2"), MN, -6); put(env(sfx("dentum"), .01, 1.4), MN, -7)
bed("drone", MN+.6, en["S06"], -19, .5, .3, 0, 900); put(env(sfx("dentum"), .02, 1.4), KB, -7); put(env(sfx("paduan"), .15, .5)[:int(1.4*SR)], KB, -18); put(jantung(), st["S06"]+.1, -8); put(jantung(), en["S06"]-.8, -7)
# ===== 2. Tiga hari sebelumnya =====
put(gong(62), st["S07"]+.05, -13); bed("burung", st["S07"], st["S11"]+.8, -23, .5, .8); bed("angin", st["S07"], st["S12"], -26, .5, .4); lagu(st["S08"]+.1, [0, 2, 3, 4, 3, 4], .7, -20); put(lari(1.6, .27)*np.linspace(1, .3, int(1.6*SR)), st["S09"]+.3, -15, .4); put(bambu(), st["S09"], -18, -.4)
for i, x in enumerate((.1, .75, 1.25, 1.65)): put(beduk(), st["S11"]+x, -9-(i % 2)*2, .5)
bed("jangkrik", st["S11"]+1, st["S15"], -24, 1, .3); put(lari(en["S12"]-st["S12"]), st["S12"], -9); put(env(sfx("whoosh"), .01, .2), st["S12"]+.6, -15, -.3); bed("napas", st["S12"], en["S12"], -19, .1, .2, 0, 3000)
put(env(sfx("dentum"), .02, 1.4), say("S14", 1)["mulai"]-.1, -10); put(jantung(), en["S14"]-.75, -9)
# ===== 3. Pencarian =====
i = 0; x = st["S15"]+.05
while x < en["S15"]-.1: put(panci([1, .84, 1.19][i % 3]), x, -14-(i % 2)*2, [-.6, .1, .6][i % 3]); i += 1; x += .21
bed("api", st["S15"], en["S17"], -22, .2, .3); bed(bambu(3), st["S16"], AT, -15, .3, .05); bed("angin", st["S16"], st["S19"], -21, .3, .4)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.4*SR)); put(r[-k:], AT-k/SR, -14); put(sfx("hentak1"), AT, -6); put(env(sfx("dentum"), .01, 1.4), AT, -6); put(jantung(), en["S17"]-.7, -9)
bed("drone", st["S18"], st["S19"], -21, .4, .2, 0, 800); put(env(sfx("desir-gelap"), .3, .6), st["S18"]+.2, -13); bed("piano", st["S19"], SN, -15, .2, .1)
put(env(sfx("dentum"), .01, 1.4), SN+.1, -7); put(sfx("hentak2"), SN+.1, -11)
# ===== 4. Gantian =====
for i in range(26): put(sfx("detak")[:int(.25*SR)], st["S20"]+.1+i*.5, -19, -.5) if st["S20"]+.1+i*.5 < SP-.9 else None
bed("drone", st["S20"], SP-.75, -19, .5, .02, 0, 800); put(env(sfx("dentum"), .01, 1.4), G1-1, -10); put(env(sfx("paduan"), .05, .4)[:int(.8*SR)], G1, -16); put(jantung(), G1, -8)
ketuks(st["S22"]+.15, -4, -.4); put(env(sfx("desir-gelap"), .2, .5), st["S22"]+1.3, -15); bed("angin", st["S23"], en["S23"], -20, .2, .2); lagu(st["S23"]+.2, [4, 3, 1], .9, -21); put(jantung(), en["S23"]-.7, -8)
put(sfx("hentak1"), SP, -3); put(env(sfx("dentum"), .01, 1.4), SP, -4); put(env(sfx("paduan"), .02, .4)[:int(1.1*SR)], SP, -12)
# ===== 5. Kebun bambu lagi =====
put(lari(en["S25"]-st["S25"], .22), st["S25"], -8); bed("napas", st["S25"], en["S26"], -18, .1, .2, 0, 3000); bed("jangkrik", st["S25"], st["S28"], -26, .3, .4); put(env(sfx("whoosh"), .01, .2), st["S25"]+.7, -15, .3)
for i in range(6): put(daun(), st["S26"]+.05+i*.46, -11, -.4+.8*(i % 2))
bed("piano", st["S26"], st["S30"], -14, .8, .8); lagu(st["S27"]+.2, [4, 3, 2, 1], .7, -21); put(daun(), TN-.15, -9); put(env(sfx("dentum"), .03, 1), TN, -13); lagu(say("S28", 1)["mulai"]-.2, [0, 2, 3, 4], .5, -18)
bed("jangkrik", st["S29"], PB, -25, .4, .3); ketuks(KP+.75, -5, 0, .4); put(env(sfx("dentum"), .02, 1.4), say("S30")["mulai"]+1.1, -9); bed("drone", say("S30")["mulai"]+1, CUT, -18, .8, .02, 0, 900); put(jantung(), en["S30"]-.75, -8)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.7*SR)); put(r[-k:], DJ-k/SR, -15); put(sfx("hentak1"), DJ, -5); put(env(sfx("dentum"), .01, 1.4), DJ, -5); put(env(sfx("paduan"), .03, .5)[:int(1.2*SR)], DJ, -14)
put(env(speed(sfx("pintu"), .72), .01, .5), PB, -5); [put(jantung(), st["S32"]+x, -7+i) for i, x in enumerate((1.4, 2.0, 2.6))]; put(env(sfx("dentum"), .01, 1.2), KI, -5); r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), 1.5*SR)); put(r[-k:], CUT-k/SR, -11)
# ===== 6. Pesan =====
bed("piano", st["S33"]+.1, st["S36"]+.3, -14, .5, .8); bed("burung", st["S33"], st["S35"], -25, .5, .5); lagu(st["S33"]+.3, [0, 2, 3, 4], 1.2, -20); bed("angin", st["S35"], st["S36"], -21, .5, .4); lagu(st["S35"]+.4, [4, 3, 1, 0], 1.0, -20); put(bambu(3), st["S35"]+.5, -19)
put(gong(54), st["S36"]+.05, -7); put(sfx("kertas"), st["S36"]+.1, -13); bed("jangkrik", st["S36"]+.4, TOTAL, -27, .6, 1.1); lagu(st["S36"]+.9, [0, 2, 1, 0], .6, -18)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(CUT, st["S33"]-CUT), (SP-.7, .68)] # sunyi sebelum hitungan sepuluh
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
