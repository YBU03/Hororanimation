#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "warung-alas-4"); SR = 24000
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).copy()
def rms(a):
    f = np.array([np.sqrt((a[i:i+480]**2).mean()) for i in range(0, len(a)-480, 480)]); return np.sqrt((f[f > f.max()*.15]**2).mean())
def fade(a):
    a = a.copy(); n = int(.012*SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
def D(f, g=.105):
    y = load(os.path.join(A, "dialog", f+".wav"))
    if f == "bt": y = np.interp(np.arange(0, len(y), .87), np.arange(len(y)), y).astype(np.float32) # Bagas yang sudah tua: lebih rendah dan pelan
    n = np.where(np.abs(y) > .02)[0]; y = fade(y[max(0, n[0]-500):n[-1]+2000]); return y*(g/rms(y))
def N(i): # narator: satu berkas per kalimat
    y = load(os.path.join(A, "narator", f"n{i:02d}.wav")); n = np.where(np.abs(y) > .015)[0]; y = fade(y[max(0, n[0]-600):n[-1]+2400]); return y*(.11/rms(y))
NR, MB, BT = "Narator", "Mbah Karso", "Bagas Tua"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .7, [(NR, "Di antara mereka, hanya Mbah Karso yang tersenyum.", N(1), 0)], .4),
("S02", .15, [(NR, "Baru sekarang, Bagas sadar.", N(2), 0)], .3),
("S03", .2, [(NR, "Mbah Karso tidak punya bayangan.", N(3), 0)], .7),
("S04", .3, [(MB, "Dulu, aku juga penjaga di sini.", D("kr1"), 0)], .35),
("S05", .25, [(MB, "Istriku sakit. Aku juga cuma pinjam.", D("kr2"), 0)], .6),
("S06", .15, [(NR, "Ia mengeluarkan sobekan kertas.", N(4), 0)], .35),
("S07", .3, [(NR, "Aturan tujuh.", N(5), .4), (NR, "Yang mengambil lebih, menggantikan yang jaga.", N(6), 0)], .7),
("S08", .1, [(NR, "Bagas cepat-cepat mengembalikan uang itu.", N(7), 0)], .3),
("S09", .1, [(NR, "Tapi di tangannya, semua sudah jadi daun kering.", N(8), 0)], .5),
("S10", .4, [(MB, "Terlambat, Le. Sekarang, aku boleh pulang.", D("kr3"), 0)], .5),
("S11", .2, [(NR, "Bayangan Mbah Karso kembali.", N(9), .45), (NR, "Bayangan Bagas, sudah hilang.", N(10), 0)], .8),
("S12", 2.3, [], 0),
("S13", .3, [(NR, "Pagi datang. Bagas mencoba pulang.", N(11), 0)], .3),
("S14", .15, [(NR, "Tapi semua jalan, kembali ke warung.", N(12), 0)], .9),
("S15", .4, [(NR, "Di rumah, Ibu masih menunggu.", N(13), 0)], .4),
("S16", .3, [(NR, "Ibu tidak pernah minta uang.", N(14), .5), (NR, "Ibu cuma minta Bagas pulang.", N(15), 0)], 1.0),
("S17", .5, [(NR, "Bertahun-tahun kemudian, seorang anak muda datang mencari kerja.", N(16), 0)], .3),
("S18", .1, [(NR, "Pemilik warungnya, seorang kakek tua.", N(17), 0)], .6),
("S19", .3, [(BT, "Patuhi aturannya, Le. Jangan tanya kenapa.", D("bt"), 0)], .5),
("S20", .15, [(NR, "Sebelum maghrib, ia buru-buru pergi.", N(18), .3), (NR, "Tanpa bayangan.", N(19), 0)], .8),
("S21", .4, [(NR, "Yang bukan hakmu, selalu ada harganya.", N(20), 0)], .7),
("S22", 3.2, [], 0),
("S23", 4.0, [], 0),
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
