#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "absen-maghrib"); SR = 24000
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).copy()
nar = load(os.path.join(A, "narator-asli.wav")); seg = json.load(open(os.path.join(H, "potongan-narator.json")))
def rms(a):
    f = np.array([np.sqrt((a[i:i+480]**2).mean()) for i in range(0, len(a)-480, 480)]); return np.sqrt((f[f > f.max()*.15]**2).mean())
def fade(a):
    a = a.copy(); n = int(.012*SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
def N(*ks): # potongan narator; jeda di dalam satu baris dibatasi .34 dtk
    o = []
    for j, k in enumerate(ks):
        a, b = seg[k]
        if j: o.append(np.zeros(int(max(0, min(.34, a-seg[ks[j-1]][1])-.13)*SR), np.float32))
        o.append(fade(nar[max(0, int((a-.04)*SR)):int((b+.09)*SR)]))
    y = np.concatenate(o); return y*(.11/rms(y))
def D(f, g=.105):
    y = load(os.path.join(A, "dialog", f+".wav")); n = np.where(np.abs(y) > .02)[0]; y = fade(y[max(0, n[0]-500):n[-1]+2000]); return y*(g/rms(y))
NR, DM, US, IB, SS = "Narator", "Dimas", "Ustaz", "Ibu", "Sosok"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .4, [(NR, "Setiap maghrib, nama Dimas dipanggil di langgar.", N(0, 1), 0)], .3),
("S02", .1, [(NR, "Malam itu, ada yang menjawab.", N(2, 3), .35), (NR, "Tapi bukan Dimas.", N(4), 0)], .75),
("S03", .35, [(NR, "Dimas pamit mengaji.", N(5), 0)], .45),
("S04", .1, [(NR, "Padahal ia kelayaban ke kebun bambu, bersama Raka.", N(6, 7), 0)], .35),
("S05", .3, [(NR, "Azan lewat.", N(8), .35), (NR, "Mereka malah tertawa.", N(9), 0)], .55),
("S06", .2, [(NR, "Lalu, dari langgar, terdengar suara absen.", N(10, 11, 12), 0)], .35),
("S07", .25, [(US, "Dimas?", D("us1"), 0)], .5),
("S08", .35, [(SS, "Hadir.", D("ss1", .09), 0)], 1.0),
("S09", .1, [(NR, "Itu suara Dimas.", N(13), .35), (NR, "Padahal Dimas di sini.", N(14), 0)], .4),
("S10", .15, [(NR, "Ia lari ke langgar, lalu mengintip.", N(15, 16), 0)], .55),
("S11", .1, [(NR, "Di tempat duduknya, ada anak memakai bajunya.", N(17, 18), 0)], .4),
("S12", .1, [(NR, "Anak itu menoleh.", N(19), .55), (NR, "Wajahnya sama.", N(20), .5), (NR, "Senyumnya tidak.", N(21), 0)], .7),
("S13", .1, [(NR, "Dimas lari pulang.", N(22), .3), (NR, "Pintu sudah terkunci.", N(23), 0)], .25),
("S14", .3, [(DM, "Bu! Ini Dimas! Buka, Bu!", D("dm1", .12), 0)], .3),
("S15", .3, [(IB, "Dimas sudah pulang dari tadi. Kamu siapa?", D("ib1"), 0)], .6),
("S16", .15, [(NR, "Dari jendela, ia melihat Ibu menyuapi anak itu.", N(24, 25), 0)], .5),
("S17", .2, [(IB, "Kalau kamu anakku, baca doa yang Ibu ajarkan.", D("ib2"), 0)], .35),
("S18", .1, [(NR, "Dimas gemetar.", N(26), .25), (NR, "Doa itu hampir ia lupa, karena terlalu sering bolos.", N(27, 28), 0)], .35),
("S19", .15, [(NR, "Terbata-bata, ia membacanya sampai selesai.", N(29, 30), 0)], .6),
("S20", .15, [(NR, "Lampu padam.", N(31), .6), (NR, "Kursi itu kosong.", N(32), 0)], .7),
("S21", .25, [(NR, "Besoknya, Dimas duduk paling depan.", N(33, 34), 0)], .35),
("S22", .1, [(US, "Dimas?", D("us1b"), .3), (DM, "Hadir, Ustaz.", D("dm2"), 0)], .45),
("S23", .15, [(NR, "Tapi malam itu, Raka tidak datang.", N(35, 36), 0)], .45),
("S24", .1, [(US, "Raka?", D("us2"), 0)], 1.3),
("S25", .1, [(SS, "Hadir.", D("ss2", .1), 0)], 1.1),
("S26", .15, [(NR, "Tempat yang kamu tinggalkan, ada yang mengisi.", N(37, 38), 0)], 1.2),
("S27", 3.4, [], 0),
]
buf = np.zeros(200*SR, np.float32); t = 0.0; shots, baris = [], []
for sid, pre, ls, post in S:
    t0 = t; t += pre
    for who, tx, y, g in ls:
        a = int(t*SR); buf[a:a+len(y)] += y; baris.append(dict(shot=sid, tokoh=who, teks=tx, mulai=round(t, 2), selesai=round(t+len(y)/SR, 2))); t += len(y)/SR+g
    t = np.ceil((t+post)*30)/30; shots.append(dict(id=sid, mulai=round(t0, 3), selesai=round(t, 3)))
buf = buf[:int(t*SR)]
lev = [round(float(min(1, np.sqrt((buf[int(i/30*SR):int((i+1)/30*SR)]**2).mean())/.16)), 2) for i in range(int(t*30))]
json.dump(dict(fps=30, total=round(t, 3), shots=shots, baris=baris, mulut=lev), open(os.path.join(H, "..", "data", "timing.json"), "w"), ensure_ascii=False)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", os.path.join(A, "vokal.wav")], input=np.clip(buf, -1, 1).astype(np.float32).tobytes(), check=True)
print("total", round(t, 2)); [print(s["id"], s["mulai"], round(s["selesai"]-s["mulai"], 2)) for s in shots]
