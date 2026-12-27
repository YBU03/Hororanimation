#!/usr/bin/env python3
"""Desain suara Terkunci Dari Dalam: vokal.wav + efek -> public/audio/terkunci-dari-dalam/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "terkunci-dari-dalam")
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
def gulung(d=1.3): # pintu gulung besi
    n = int(d*SR); t = np.arange(n)/SR; y = np.zeros(n, np.float32)
    for x in np.arange(0, d-.08, .055): k = int(.07*SR); i = int(x*SR); y[i:i+k] += (filt(rng.standard_normal(k), 300, 4200)*np.exp(-np.arange(k)/SR*55)*rng.uniform(.6, 1)).astype(np.float32)
    return reverb(env(y/np.abs(y).max(), .1, .2), .8, .3)
def selot(p=1.0): # selot besi digeser lalu mentok
    n = int(.22*SR); y = env(filt(rng.standard_normal(n), 1400, 6500), .05, .04); y = y/np.abs(y).max()*.45; z = tones([410*p, 1130*p, 2210*p, 3370*p], [26, 30, 36, 44], None, .4); return reverb(np.concatenate([y, z/np.abs(z).max()]).astype(np.float32), .7, .25)
def air(d): # keran mengalir
    n = int(d*SR); y = filt(rng.standard_normal(n), 700, 7000)+.8*filt(rng.standard_normal(n), 250, 900); return env((y/np.abs(y).max()).astype(np.float32), .15, .3)
def krek(d=1.0): # engsel lemari kayu
    n = int(d*SR); t = np.arange(n)/SR; f = 90+70*np.sin(np.pi*t/d)+20*np.sin(2*np.pi*3*t); y = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(.5+.5*rng.random(n)); return reverb(env(filt(y.astype(np.float32), 380, 2600), .15, .3), .9, .3)
def naik(T, d=1.4, g=-14): # riser berakhir tepat di T
    r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), d*SR)); put(r[-k:], T-k/SR, g)
# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Narator": w = y*.95+reverb(filt(y, 120, 5200), .45, .5)[:len(y)]*.10+filt(y, 90, 260)*.12 # ruang kecil dan hangat, supaya tidak kering
    elif s == "S14": w = y*.9+reverb(filt(y, 200, 4200), 1.3, .5)[:len(y)]*.2 # kenangan
    elif k == "Dito": w = y+reverb(filt(y, 120, 5000), 1.4, .5)[:len(y)]*.18
    else: w = y*.95+reverb(filt(y, 120, 5000), .6, .5)[:len(y)]*.13 # ruang belakang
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


# ===== 1. Tempat kejadian =====
put(selot(.8), .15, -5); put(env(sfx("dentum"), .01, 1.4), .32, -8); bed("drone", 0, st["S03"], -20, .4, .5, 0, 700); bed("dengung", 0, st["S03"], -27, .3, .3)
for i in range(9): put(tetes([1, .9, 1.1][i % 3]), .9+i*1.05, -17, .5)
put(selot(), say("S01")["mulai"]+3.6, -9, .3); put(jantung(), en["S01"]-.4, -11); put(gulung(1.5), st["S02"]+.05, -10, -.2); put(env(sfx("desir-gelap"), .2, .8), st["S02"]+1.6, -15); put(jantung(), en["S02"]-.7, -9)
bed("burung", st["S03"], st["S05"], -26, .4, .4); put(air(3.4), st["S03"], -25, .4); put(sfx("kertas")[:int(.5*SR)], say("S03")["mulai"]+.3, -15, -.4); put(sfx("kertas")[:int(.5*SR)], say("S04")["mulai"]+.3, -15, .4); lagu(st["S03"]+.1, [0, 2, 1, 3, 2, 0], 1.0, -21)
bed("drone", st["S05"], st["S08"], -20, .4, .3, 0, 700)
for i in range(8): put(tetes([1, .9, 1.1][i % 3]), st["S05"]+.4+i*1.15, -16, .5)
put(sfx("klik"), st["S05"]+.05, -13); lagu(st["S05"]+.5, [4, 3, 1, 0], 1.1, -22); put(sfx("kertas")[:int(.6*SR)], st["S06"]+.1, -13); put(env(sfx("dentum"), .03, 1.2), say("S06")["mulai"]+2.7, -12); put(sfx("kertas")[:int(.6*SR)], say("S07")["mulai"]+.6, -13); put(jantung(), en["S07"]-.65, -9)
# ===== 2. Tanya jawab =====
bed(derau(4), st["S08"], st["S14"], -33, .2, .1)
for i in range(40):
    x = st["S08"]+.1+i*.5
    if x < st["S13"]: put(sfx("detak")[:int(.25*SR)], x, -20, -.5)
bed("drone", st["S08"], st["S13"], -23, .5, .05, 0, 600); put(gong(62), st["S08"]+.05, -15); put(env(sfx("dentum"), .02, 1.2), st["S11"]+.05, -13); put(ketuk(.8), say("S12")["mulai"]-.12, -6); put(env(sfx("dentum"), .01, 1.4), say("S12")["selesai"]+.05, -8); put(jantung(), en["S12"]-.5, -8)
put(jantung(), st["S13"]+.15, -9); KP = say("S13")["selesai"]; naik(KP+.05, 1.4, -15); put(sfx("hentak2"), KP+.05, -8); put(env(sfx("dentum"), .01, 1.4), KP+.05, -6)
put(air(en["S14"]-st["S14"]+.1), st["S14"], -15, .1); [put(gelasgetar()[:int(.12*SR)], st["S14"]+x, -15, .2) for x in (.5, 1.7, 2.8)]
bed("drone", st["S15"], st["S16"], -18, .2, .3, 0, 900); [put(jantung(), st["S15"]+x, -8) for x in (.05, 1.6, 2.9, 4.0)]
# ===== 3. Tiga belas tahun lalu =====
put(gong(54), st["S16"]+.02, -10); bed("angin", st["S16"], st["S17"]+1.4, -20, .3, .3); bed("jangkrik", st["S16"], st["S17"]+1.4, -26, .3, .3); PG = say("S16")["mulai"]+1.5; put(env(speed(sfx("pintu"), .8), .01, .4), PG-.2, -9); put(env(sfx("dentum"), .01, 1.4), PG+.6, -9); bed("piano", say("S16")["mulai"]+3.3, say("S17")["mulai"]+1.4, -17, .3, .3)
C1 = say("S17")["mulai"]+1.35; C2 = say("S17")["mulai"]+3.6; put(motor(1.6)*np.linspace(1, .2, int(1.6*SR)), C1-.2, -17, -.3); bed("drone", C1, en["S18"], -20, .3, .2, 0, 800); put(piring()[:int(.4*SR)], C2+.1, -16); put(tetes(.8), C2+.55, -10); put(env(sfx("desir-gelap"), .2, .6), C2+.3, -13); put(jantung(), en["S17"]-.6, -8)
lagu(st["S18"]+.1, [0, 2, 3, 4, 3], .7, -20); [put(langkah, st["S18"]+.2+i*.45, -17) for langkah in [ketuk(.6)[:int(.2*SR)]] for i in range(8)]; YG = say("S18")["selesai"]-.35; put(env(sfx("dentum"), .01, 1.2), YG, -8)
# ===== 4. Kakak dan adik =====
bed(derau(4), st["S19"], st["S24"], -34, .2, .2); bed("drone", st["S19"], st["S20"], -23, .3, .3, 0, 700); put(jantung(), en["S19"]-.65, -10); put(sfx("kertas"), say("S20")["mulai"]+.4, -11); bed("piano", st["S20"]+1.5, st["S22"]+.2, -14, 1, .5); lagu(st["S21"]+.2, [4, 3, 2, 1], .8, -20)
put(selot(.9), say("S22")["mulai"]+.72, -6); put(env(sfx("dentum"), .02, 1.2), say("S22")["mulai"]+.95, -11); FT = say("S23")["mulai"]+2.05; bed("piano", st["S23"], st["S24"]+.2, -15, .4, .6); put(ketuk(1.5)[:int(.2*SR)], FT, -10); put(sfx("kertas")[:int(.4*SR)], FT-.2, -14); lagu(FT, [0, 2, 4], .45, -17); put(tetes(1.1), say("S23")["selesai"]+.33, -9)
# ===== 5. Lemari =====
put(krek(1.1), st["S24"]+.45, -5, .1); put(jantung(), st["S24"]+.1, -11); bed("drone", st["S24"]+1.2, st["S28"], -18, .5, .3, 0, 900); LM = say("S24")["selesai"]+.15; naik(LM, 1.3, -15); put(sfx("hentak1"), LM, -8); put(env(sfx("dentum"), .01, 1.4), LM, -7)
put(krek(1.5), say("S25")["mulai"]-.15, -10, .1); bed("napas", st["S25"], en["S25"], -24, .2, .3, 0, 3000); lagu(st["S26"]+.3, [4, 3, 1, 0], 1.1, -20); put(env(sfx("dentum"), .03, 1.2), say("S26")["mulai"]+1.6, -11)
[put(jantung(), st["S27"]+x, -8) for x in (.05, 1.0, 1.9)]; DT = say("S27")["selesai"]+.08; put(sfx("hentak2"), DT, -8); put(env(sfx("dentum"), .01, 1.6), DT, -4)
put(sfx("kertas")[:int(.5*SR)], st["S28"]+1.25, -8); put(sfx("kertas"), st["S28"]+1.75, -7); bed("drone", st["S28"], st["S28"]+3.0, -19, .2, .3, 0, 700); lagu(st["S28"]+.3, [1, 0], 1.3, -18); put(jantung(), st["S28"]+2.4, -7); CUT = st["S28"]+3.05
# ===== 6. Pesan =====
bed("piano", st["S29"]+.1, st["S31"]+.3, -14, .5, .8); lagu(st["S29"]+.3, [0, 2, 3, 4], 1.1, -20); bed("burung", st["S30"], st["S31"], -24, .5, .4); put(ketuk(1.3)[:int(.25*SR)], st["S30"]+.85, -10); lagu(st["S30"]+.5, [4, 3, 1, 0], 1.2, -20)
put(gong(54), st["S31"]+.05, -7); put(sfx("kertas"), st["S31"]+.1, -13); bed("jangkrik", st["S31"]+.4, TOTAL, -27, .6, 1.1); lagu(st["S31"]+.9, [0, 2, 1, 0], .6, -18)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(2.5)
hening = [(CUT, st["S29"]-CUT), (KP-1e-3, 0)]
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
