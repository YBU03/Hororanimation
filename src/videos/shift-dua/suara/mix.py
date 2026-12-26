#!/usr/bin/env python3
"""Desain suara Shift Dua: vokal.wav + efek -> public/audio/shift-dua/final.wav (jalankan vokal.py dulu)."""
import json, os, subprocess, sys
import numpy as np
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.dirname(V))
from alat_suara import *
B = os.path.join(V, "..", "..", "..", "public", "audio", "shift-dua")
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
CK = say("S12")["selesai"]; KC = st["S14"]+1.5; NM = st["S20"]+2.05; MT = say("S21")["mulai"]+.2; SA = st["S22"]+.25; SB = say("S22")["mulai"]+1.3; BD = say("S24", 1)["mulai"]+.65; NY = say("S25")["mulai"]+1.1; KS = st["S32"]+2.15; NJ = st["S32"]+3.2; CUT = en["S32"]-.35

# --- warna suara tokoh ---
voc = np.zeros((N, 2), np.float32); dry = vo.copy()
for x in D["baris"]:
    a, b = int((x["mulai"]-.03)*SR), int((x["selesai"]+.03)*SR); y = vo[a:b].copy(); w = None; s = x["shot"]; k = x["tokoh"]; pan = 0
    if k == "Penelepon": w = telepon(y)*1.35
    elif k == "Wati": w = reverb(filt(y, 70, 7000), 2.0, .28)*1.2; q = filt(speed(y, .5)[:len(y)], 40, 500); w[:len(q)] += q*.25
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


# ===== 1. Sabtu, Minggu, Senin =====
put(sfx("klik"), .06, -6); put(env(sfx("kertas"), .01, .2), .1, -12); lagu(.3, [0, 2, 3, 4, 3], .75, -20)
bed(jahit(4), st["S02"], st["S03"], -20, .2, .2); bed("gumam-pasar", st["S02"], st["S03"], -25, .3, .3); lagu(st["S02"]+.4, [3, 4, 2, 3], .9, -22)
m = motor(en["S03"]-st["S03"]); put(m*np.linspace(.12, 1, len(m)), st["S03"], -14); put(beduk(), st["S03"]+.15, -11, .4); put(beduk(), st["S03"]+1.4, -14, .4)
put(motor(st["S08"]-st["S04"], 48), st["S04"], -23); bed("jangkrik", st["S04"], st["S06"], -24, .3, .3); bed("angin", st["S04"], st["S09"], -23, .5, .4)
put(env(sfx("desir-gelap"), .3, .8), st["S04"]+.3, -15); bed("drone", st["S06"], st["S09"], -21, .4, .5, 0, 800); put(jantung(), st["S06"]+.05, -10); put(jantung(), en["S06"]-.75, -9)
put(motor(en["S08"]-st["S08"], 60), st["S08"], -16); put(env(sfx("dentum"), .02, 1.4), say("S08")["mulai"]+1.6, -10)
# ===== 2. Shift dua =====
put(reverb(tones([740, 1480, 2220], [2, 3, 4], None, 1.1), .9, .3), st["S09"]+.05, -11); bed(derau(3), st["S09"], st["S21"], -31, .4, .1); bed("gumam-pasar", st["S09"], st["S10"], -27, .3, .2)
put(env(sfx("dentum"), .02, 1.2), st["S11"], -9); put(jantung(), st["S11"]+.1, -10); put(env(sfx("desir-gelap"), .1, .5), en["S11"]-.9, -13)
bed(jahit(4, 12), st["S12"], st["S13"], -17, .1, .15); put(listrik(), CK+.1, -13, .3); put(listrik(), CK+.7, -15, -.3)
for i in range(6): put(sfx("langkah-pelan")[:int(.4*SR)], st["S13"]+.1+i*.5, -12, -.2)
put(env(reverb(speed(sfx("pintu"), .85), .8, .3), .01, .4), st["S13"]+1.7, -13)
for i, x in enumerate((.15, .8, 2.6)): put(tetes(1-.05*i), st["S14"]+x, -11, .3)
bed("drone", st["S13"], st["S15"], -20, .8, .4, 0, 800); put(listrik(), KC-.15, -9); put(sfx("hentak2"), KC+.15, -9); put(env(sfx("dentum"), .01, 1.4), KC+.15, -8); put(jantung(), KC+.8, -8)
for x in (.05, 1.05, 2.05, 3.05, 4.05):
    if st["S15"]+x < en["S15"]-.5: put(dering(), st["S15"]+x, -10); put(nadaibu(), st["S15"]+x, -15)
bed(jahit(4), st["S15"], st["S20"], -29, .3, .3); put(sfx("klik"), st["S16"]+.05, -8); k = say("S16")["mulai"]; put(env(sfx("dentum"), .02, 1.4), k+1.2, -10); bed("drone", k+1, NM, -20, 1, .02, 0, 900)
put(sfx("ketik")[:int(.4*SR)], say("S17")["mulai"]+1.4, -11); put(env(sfx("desir-gelap"), .1, .5), say("S17")["mulai"]+1.3, -14)
put(jantung(), st["S18"]+.05, -10); put(jantung(), en["S18"]-.8, -9); put(jantung(), en["S19"]-.75, -8)
for i in range(3): put(jantung(), st["S20"]+.15+i*.62, -7+i)
r = env(filt(sfx("riser"), 0, 4500), .3, .01); k = int(min(len(r), 1.8*SR)); put(r[-k:], NM-k/SR, -13)
put(sfx("hentak1"), NM, -4); put(env(sfx("dentum"), .01, 1.4), NM, -5); put(env(sfx("paduan"), .03, .5)[:int(1.1*SR)], NM, -14)
# ===== 3. Mesin mati, pingsan =====
bed(jahit(4, 12), st["S21"], MT, -17, .05, .06)
for i in range(4): put(ketuk(.6), MT+i*.34, -7, -.6+i*.4); put(listrik()[:int(.2*SR)], MT+i*.34, -14, -.6+i*.4)
put(env(sfx("dentum"), .01, 1.4), MT+1.1, -7)
put(jerit(1.2, 640), SA, -13, 0)
for i, (f, p) in enumerate(((560, -.7), (720, .7), (480, .3), (660, -.3))): put(jerit(1.4+.1*i, f, i*.4), SB+i*.13, -16, p)
put(sfx("hentak2"), SB, -10); bed("drone", st["S22"], en["S23"], -19, .2, .5, 0, 900); put(jerit(1.1, 520, 1), st["S23"]+.1, -23, .5)
for i, x in enumerate((.6, 1.15, 1.65, 2.15)): put(jatuh(), st["S23"]+x, -7, [-.4, .4, -.2, .2][i])
bed("napas", st["S24"], st["S24"]+1.6, -20, .2, .3, 0, 2400); put(env(sfx("whoosh"), .01, .2), say("S24", 1)["mulai"]-.3, -14); bed("angin", say("S24", 1)["mulai"]-.2, en["S24"], -20, .2, .4); put(gong(58), BD, -10); put(env(sfx("dentum"), .02, 1.4), BD, -9)
# ===== 4. Empat puluh hari =====
for i in range(8): put(sfx("detak")[:int(.25*SR)], st["S25"]+.15+i*.25, -15, -.3)
put(sfx("klik"), NY, -5); bed(jahit(4, 13), NY, en["S25"], -12, .02, .15); put(env(sfx("dentum"), .01, 1.2), NY, -9)
bed("piano", st["S26"], st["S27"]+.2, -14, .6, .6); lagu(st["S26"]+.3, [0, 2, 3, 2, 4], 1.0, -21)
bed(jahit(4), st["S27"], st["S29"], -27, .3, .4); bed("drone", st["S28"]+.8, en["S29"], -21, .8, .4, 0, 800); k = say("S29")["selesai"]; put(sfx("hentak2"), k+.35, -11); put(env(sfx("dentum"), .01, 1.4), k+.35, -8); put(jantung(), k+.9, -9)
bed("piano", st["S30"]+.2, st["S32"]+.4, -13, .8, .8); lagu(st["S30"]+.5, [4, 3, 1, 0], 1.1, -21); lagu(st["S31"]+.3, [0, 2, 3, 4, 4], 1.0, -19)
bed("angin", st["S32"], CUT, -24, .4, .02)
for i in range(3): put(sfx("detak")[:int(.25*SR)], st["S32"]+.35+i*.5, -14, -.3)
put(listrik(), KS-.4, -8); put(sfx("hentak1"), KS, -6); put(env(sfx("dentum"), .01, 1.2), KS, -6); put(sfx("klik"), NJ-.03, -5); put(jahit(CUT-NJ, 13), NJ, -9, .4)
r = env(filt(sfx("riser"), 0, 5000), .2, .004); k = int(min(len(r), 1.2*SR)); put(r[-k:], CUT-k/SR, -13)
put(gong(54), st["S33"]+.05, -7); put(sfx("kertas"), st["S33"]+.1, -13); bed("jangkrik", st["S33"]+.4, TOTAL, -27, .6, 1.1); lagu(st["S33"]+.9, [0, 2, 1, 0], .6, -18)

# --- ducking + master ---
e = np.sqrt(filt(np.abs(vo), 0, 6).clip(0)); e = np.clip(e/.2, 0, 1); fx *= (1-(1-db(-12))*e)[:, None]; fx *= db(.5)
hening = [(CUT, st["S33"]-CUT)]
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
