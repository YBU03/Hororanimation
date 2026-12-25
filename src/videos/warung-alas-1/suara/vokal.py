#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "warung-alas-1"); SR = 24000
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
NR, MB, BG, PC = "Narator", "Mbah Karso", "Bagas", "Pocong"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .5, [(NR, "Di tengah alas, ada warung yang lampunya tidak boleh mati.", N(0), 0)], .35),
("S02", .1, [(NR, "Siang, pembelinya orang.", N(1), .3), (NR, "Malam, belum tentu.", N(2, 3), 0)], .75),
("S03", .3, [(NR, "Bagas butuh uang untuk obat Ibu.", N(4), 0)], .3),
("S04", .1, [(NR, "Ia jadi penjaga malam di sana.", N(5), 0)], .25),
("S05", .15, [(MB, "Patuhi aturannya, Le. Jangan tanya kenapa.", D("mb1"), 0)], .3),
("S06", .1, [(NR, "Sebelum maghrib, Mbah Karso buru-buru pergi.", N(6, 7), 0)], .4),
("S07", .1, [(NR, "Di balik pintu, ada tujuh aturan.", N(8, 9), .25), (NR, "Yang terakhir, sobek.", N(10, 11), 0)], .45),
("S08", .1, [(NR, "Aturan satu. Lampu depan jangan pernah mati.", N(12, 13, 14), 0)], .3),
("S09", .1, [(NR, "Aturan dua.", N(15), .25), (NR, "Kalau pembeli tidak memegang gelasnya, jangan ditanya.", N(16, 17), 0)], .3),
("S10", .1, [(NR, "Bagas malah tertawa.", N(18), 0)], .4),
("S11", .2, [(NR, "Tengah malam, ada pembeli duduk di pojok.", N(19, 20), 0)], .5),
("S12", .3, [(PC, "Kopi... satu.", D("pc1"), 0)], .5),
("S13", .15, [(NR, "Kopinya sampai dingin.", N(21), .3), (NR, "Tidak disentuh.", N(22), 0)], .45),
("S14", .1, [(NR, "Bagas hampir bertanya.", N(23), .2), (BG, "Mas, kok nggak...", D("bg1"), 0)], .3),
("S15", .1, [(NR, "Lalu ia melihat kain putih itu.", N(24, 25), .45), (NR, "Tangannya terikat.", N(26), 0)], .9),
("S16", .15, [(NR, "Tiba-tiba, lampu depan berkedip.", N(27, 28), 0)], .4),
("S17", .1, [(NR, "Di luar, mereka sudah berbaris.", N(29), 0)], .5),
("S18", .1, [(NR, "Setiap lampu berkedip, mereka maju selangkah.", N(30, 31), 0)], 1.1),
("S19", .1, [(NR, "Bagas memutar bohlam itu.", N(32), 0)], .75),
("S20", .1, [(NR, "Terang.", N(33), .4), (NR, "Jalan kosong.", N(34), 0)], .5),
("S21", .15, [(NR, "Di meja pojok, uangnya pas.", N(35, 36), .3), (NR, "Baunya tanah kuburan.", N(37), 0)], .45),
("S22", .15, [(NR, "Tidak semua larangan dijelaskan.", N(38), .3), (NR, "Tapi selalu ada alasannya.", N(39), 0)], .5),
("S23", .15, [(NR, "Lalu, dari atap, ada yang tertawa.", N(40, 41, 42), 0)], .8),
("S24", .1, [(NR, "Aturan empat. Jangan mendongak.", N(43, 44), 0)], 1.5),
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
