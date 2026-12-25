#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "warung-alas-3"); SR = 24000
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
NR, GD, TG, BG, MB = "Narator", "Genderuwo", "Tetangga", "Bagas", "Mbah Karso"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .55, [(NR, "Tidak ada kursi sebesar itu di warung ini.", N(0), 0)], .35),
("S02", .1, [(NR, "Tapi tamunya sudah di pintu.", N(1), 0)], .6),
("S03", .1, [(NR, "Bagas menyatukan tiga bangku, lalu mundur.", N(2, 3), 0)], .4),
("S04", .5, [(NR, "Bangku itu berderit.", N(4), .35), (NR, "Tapi tidak patah.", N(5), 0)], .4),
("S05", .5, [(GD, "Kopi. Satu teko.", D("gd"), 0)], .6),
("S06", .2, [(NR, "Ia minum sekali teguk.", N(6), .45), (NR, "Lalu pergi, tanpa suara.", N(7, 8), 0)], .5),
("S07", .15, [(NR, "Di atas meja, ada setumpuk uang.", N(9), 0)], .35),
("S08", .1, [(NR, "Terlalu banyak untuk satu teko kopi.", N(10), 0)], .35),
("S09", .1, [(NR, "Aturan enam. Jangan ambil uang lebih.", N(11, 12), 0)], .35),
("S10", .1, [(NR, "Bagas mengambil harga kopinya saja.", N(13), 0)], .5),
("S11", .5, [(NR, "Lalu, ada telepon dari rumah.", N(14, 15), 0)], .3),
("S12", .2, [(TG, "Gas, obat Ibumu habis. Pagi ini harus beli.", D("tg"), 0)], .5),
("S13", .15, [(NR, "Bagas menatap uang itu.", N(16), .35), (NR, "Lama sekali.", N(17), 0)], .9),
("S14", .2, [(BG, "Cuma pinjam.", D("bp"), 0)], .5),
("S15", .15, [(NR, "Ia ambil satu lembar.", N(18), .35), (NR, "Lalu satu lagi.", N(19), .35), (NR, "Lalu semuanya.", N(20), 0)], .5),
("S16", .15, [(NR, "Jam dinding berhenti.", N(21), .4), (NR, "Jangkrik diam.", N(22), 0)], .8),
("S17", .1, [(NR, "Satu per satu, bangku kosong itu terisi.", N(23), 0)], .7),
("S18", .1, [(NR, "Yang di pojok.", N(24), .35), (NR, "Yang di atap.", N(25), .35), (NR, "Yang berambut panjang.", N(26), 0)], .35),
("S19", .2, [(NR, "Semuanya menoleh ke Bagas.", N(27), 0)], 1.1),
("S20", .2, [(NR, "Butuh, bukan alasan mengambil yang bukan hak kita.", N(28), 0)], .55),
("S21", .2, [(NR, "Lalu, lampu depan padam.", N(29, 30), 0)], .6),
("S22", .3, [(NR, "Dari dalam gelap, ada suara yang ia kenal.", N(31, 32), 0)], .35),
("S23", .5, [(MB, "Sudah kubilang, Le. Patuhi aturannya.", D("kr"), 0)], .5),
("S24", 2.5, [], 0),
("S25", 3.6, [], 0),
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
