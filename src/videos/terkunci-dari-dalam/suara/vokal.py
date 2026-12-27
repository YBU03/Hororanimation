#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "terkunci-dari-dalam"); SR = 24000
def load(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32).copy()
def rms(a):
    f = np.array([np.sqrt((a[i:i+480]**2).mean()) for i in range(0, len(a)-480, 480)]); return np.sqrt((f[f > f.max()*.15]**2).mean())
def fade(a):
    a = a.copy(); n = int(.012*SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
def D(f, g=.105):
    y = load(os.path.join(A, "dialog", f+".wav"))
    n = np.where(np.abs(y) > .02)[0]; y = fade(y[max(0, n[0]-500):n[-1]+2000]); return y*(g/rms(y))
def N(i): # narator: satu berkas per kalimat
    y = load(os.path.join(A, "narator", f"n{i:02d}.wav")); n = np.where(np.abs(y) > .015)[0]; y = fade(y[max(0, n[0]-600):n[-1]+2400]); return y*(.11/rms(y))
NR, RT, YG, DT = "Narator", "Ratna", "Yoga", "Dito"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .8, [(NR, "Pak Harun ditemukan tewas di cucian motornya. Pintunya terkunci dari dalam.", N(1), 0)], .4),
("S02", .2, [(NR, "Di dalam, cuma ada satu orang lagi. Dan ia tidak lari.", N(2), 0)], .7),
("S03", .3, [(NR, "Ini Yoga, sembilan belas tahun. Karyawan Pak Harun.", N(3), 0)], .3),
("S04", .2, [(NR, "Dan ini Ratna, polisi yang menangani kasusnya.", N(4), 0)], .4),
("S05", .3, [(NR, "Tidak ada luka. Tidak ada senjata. Tidak ada barang yang aneh.", N(5), 0)], .3),
("S06", .3, [(NR, "Hanya ada potongan foto, di tangan korban. Foto anak perempuan.", N(6), 0)], .4),
("S07", .3, [(NR, "Ratna diam-diam menyimpannya.", N(7), 0)], .7),
("S08", .6, [(RT, "Kamu yang antar kopinya, kan?", D("r1"), 0)], .4),
("S09", .3, [(YG, "Iya, Bu.", D("y1"), 0)], .4),
("S10", .2, [(RT, "Pintunya, kamu yang kunci?", D("r2"), .55), (YG, "Iya, Bu. Saya.", D("y2"), 0)], .4),
("S11", .3, [(NR, "Semuanya terlalu mudah.", N(8), 0)], .5),
("S12", .3, [(RT, "Kalau begitu, kamu pembunuhnya.", D("r3"), 0)], .9),
("S13", .8, [(YG, "Bu, dari tadi saya tidak pernah bilang soal kopi.", D("y3"), 0)], .8),
("S14", .3, [(YG, "Gelasnya sudah saya cuci, sebelum polisi datang.", D("y4"), 0)], .4),
("S15", .5, [(NR, "Ratna terdiam. Hanya pembunuhnya yang tahu soal kopi itu.", N(9), 0)], .8),
("S16", .5, [(NR, "Tiga belas tahun lalu, Pak Harun membunuh seorang ayah. Ia tidak pernah dihukum.", N(10), 0)], .4),
("S17", .2, [(NR, "Ratna, anaknya. Sore itu ia menyamar jadi pelanggan, lalu meracuni kopinya.", N(11), 0)], .4),
("S18", .2, [(NR, "Dan ia sudah menyiapkan orang untuk disalahkan. Yoga.", N(12), 0)], .6),
("S19", .5, [(RT, "Kalau kamu tahu, kenapa kamu diam?", D("r4"), 0)], .7),
("S20", .4, [(NR, "Yoga mengeluarkan potongan foto yang satu lagi. Foto anak laki-laki.", N(13), 0)], .5),
("S21", .7, [(YG, "Karena saya sudah lama mencari Kakak.", D("y5"), 0)], 1.0),
("S22", .3, [(NR, "Yoga mengunci pintu itu, supaya hanya dia yang dituduh.", N(14), 0)], .4),
("S23", .4, [(NR, "Orang yang Ratna jebak, adik kandungnya sendiri.", N(15), 0)], 1.0),
("S24", 1.3, [(NR, "Lalu, terdengar suara dari balik lemari.", N(16), 0)], .8),
("S25", .3, [(NR, "Dito, anak Pak Harun. Ia mendengar semuanya.", N(17), 0)], .4),
("S26", .3, [(NR, "Umurnya enam tahun. Sama seperti Yoga, waktu ayahnya dibunuh.", N(18), 0)], .5),
("S27", .9, [(DT, "Aku akan ingat wajah kalian.", D("d1"), 0)], .9),
("S28", 3.4, [], 0),
("S29", .5, [(NR, "Dendam tidak pernah selesai. Ia cuma berpindah tangan.", N(19), 0)], .6),
("S30", .3, [(NR, "Kalau kamu disakiti, cari keadilan. Jangan jadi pembunuh berikutnya.", N(20), 0)], 1.0),
("S31", 4.0, [], 0),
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
