#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "warung-alas-2"); SR = 24000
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
NR, KT, PR = "Narator", "Kuntilanak", "Perempuan"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .55, [(NR, "Kalau ada tawa dari atap, jangan mendongak.", N(0, 1), 0)], .35),
("S02", .1, [(NR, "Bagas hampir melanggarnya.", N(2), 0)], .4),
("S03", .1, [(NR, "Lalu, sehelai rambut jatuh ke gelasnya.", N(3, 4), 0)], .35),
("S04", .1, [(NR, "Panjang sekali.", N(5), .3), (NR, "Dan masih terus turun.", N(6), 0)], .4),
("S05", .05, [(NR, "Bagas cepat\u2060-\u2060cepat menunduk.", N(7), 0)], .3),
("S06", .5, [(KT, "Bagas... ini Ibu. Lihat ke atas, Nak.", D("ib"), 0)], .45),
("S07", .1, [(NR, "Itu suara Ibu.", N(8), 0)], .4),
("S08", .1, [(NR, "Padahal Ibu di rumah.", N(9), .25), (NR, "Tidak bisa berjalan.", N(10), 0)], .45),
("S09", .1, [(NR, "Bagas memejamkan mata.", N(11), .35), (NR, "Tawa itu menjauh.", N(12), 0)], .5),
("S10", .15, [(NR, "Saat ia membuka mata, ada perempuan di depan meja.", N(13, 14), 0)], .4),
("S11", .1, [(NR, "Cantik.", N(15), .3), (NR, "Rambutnya panjang. Bajunya putih.", N(16, 17), 0)], .35),
("S12", .2, [(PR, "Kopi pahit, Mas.", D("pr"), 0)], .4),
("S13", .1, [(NR, "Aturan tiga. Jangan lihat punggungnya.", N(18, 19), 0)], .35),
("S14", .1, [(NR, "Ia minum pelan.", N(20), .35), (NR, "Tapi kopinya menetes ke lantai.", N(21), 0)], .5),
("S15", .1, [(NR, "Padahal gelasnya tidak bocor.", N(22, 23), 0)], .45),
("S16", .15, [(NR, "Perempuan itu berdiri, lalu berbalik.", N(24, 25), 0)], .45),
("S17", .1, [(NR, "Bagas menatap meja.", N(26), .25), (NR, "Tapi di teko, ada pantulannya.", N(27, 28), 0)], .7),
("S18", .05, [(NR, "Cepat-cepat, ia tutup teko itu dengan handuk.", N(29, 30), 0)], .35),
("S19", .3, [(PR, "Mas pintar. Penjaga yang dulu... tidak.", D("pt"), 0)], .5),
("S20", .1, [(NR, "Lalu ia hilang.", N(31), .25), (NR, "Uangnya pas.", N(32), 0)], .4),
("S21", .15, [(NR, "Tidak semua yang bikin penasaran, harus dilihat.", N(33, 34), 0)], .55),
("S22", .2, [(NR, "Menjelang subuh, tercium bau singkong bakar.", N(35, 36), 0)], .4),
("S23", .1, [(NR, "Aturan lima. Tambah satu kursi besar.", N(37, 38), 0)], .35),
("S24", .1, [(NR, "Tapi di warung itu, tidak ada kursi besar.", N(39, 40), 0)], .3),
("S25", 2.7, [], 0),
("S26", 3.6, [], 0),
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
