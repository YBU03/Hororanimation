#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "angkot-terakhir"); SR = 24000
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
NR, RN, IB, SP, DM, ID = "Narator", "Rani", "Ibu", "Sopir", "Dimas", "Ibu Dimas"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .5, [(NR, "Tujuh panggilan dari Ibu.", N(1), .25), (NR, "Tidak satu pun, Rani angkat.", N(2), 0)], .3),
("S02", .3, [(RN, "Bawel banget, sih.", D("r1"), 0)], .5),
("S03", .3, [(NR, "Maghrib sudah lewat.", N(3), .3), (NR, "Tinggal satu angkot di jalan itu.", N(4), 0)], .5),
("S04", .4, [(NR, "Di dalam, semua penumpang menunduk.", N(5), 0)], .4),
("S05", .15, [(NR, "Di pangkuan mereka, HP menyala. Bergetar.", N(6), 0)], .4),
("S06", .15, [(NR, "Semuanya dari orang yang sama.", N(7), .5), (NR, "Rumah.", N(8), 0)], .7),
("S07", .2, [(NR, "Tapi tidak ada yang mengangkat.", N(9), 0)], .8),
("S08", .3, [(RN, "Kiri, Pak!", D("r2"), 0)], .6),
("S09", .2, [(NR, "Angkotnya tidak berhenti.", N(10), 0)], .7),
("S10", .5, [(SP, "Yang tidak menjawab, tidak usah turun.", D("sp"), 0)], .6),
("S11", .2, [(NR, "Rani melihat, kaca spion.", N(11), .4), (NR, "Kursi sopirnya, kosong.", N(12), 0)], .8),
("S12", .5, [(NR, "Lalu HP⁠-⁠nya bergetar. Ibu.", N(13), .3), (NR, "Baterainya satu persen.", N(14), 0)], .4),
("S13", .3, [(RN, "Bu! Rani mau pulang, Bu!", D("r3"), 0)], .4),
("S14", .3, [(IB, "Iya, Nak. Ibu tunggu di depan.", D("ib"), 0)], .5),
("S15", .5, [(NR, "Pintu angkot terbuka.", N(15), 0)], .4),
("S16", .2, [(NR, "Tapi ada tangan dingin, menahan Rani.", N(16), 0)], .7),
("S17", .4, [(DM, "Tolong, kabari Ibu saya.", D("dm"), 0)], .7),
("S18", .3, [(NR, "Malam itu, Rani menelepon nomor yang ia berikan.", N(17), 0)], .5),
("S19", .6, [(ID, "Dimas? Kamu di mana, Nak?", D("id"), 0)], .6),
("S20", .2, [(NR, "Sudah dua belas tahun, ibu itu menunggu telepon anaknya.", N(18), 0)], .7),
("S21", .3, [(NR, "Angkat teleponnya, selagi masih ada yang menunggu.", N(19), 0)], .9),
("S22", 4.0, [], 0),
("S23", 3.8, [], 0),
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
