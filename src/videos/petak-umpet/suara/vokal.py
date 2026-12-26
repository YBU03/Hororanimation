#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "petak-umpet"); SR = 24000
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
NR, LR, BY, IB, MB, PN = "Narator", "Laras", "Banyu", "Ibu", "Mbah Darmi", "Peniru"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .7, [(PN, "Tujuh. Delapan. Sembilan.", D("p1"), 0)], .4),
("S02", .2, [(NR, "Tengah malam, adiknya berdiri di pojok kamar. Berhitung.", N(1), 0)], .4),
("S03", .3, [(LR, "Banyu?", D("l1"), 0)], .6),
("S04", .3, [(NR, "Ia menoleh.", N(2), 0)], .9),
("S05", .1, [(NR, "Wajahnya persis Banyu. Tapi kakinya, terbalik.", N(3), 0)], .9),
("S06", .2, [(LR, "Kamu siapa?", D("l2"), 0)], .9),
("S07", .7, [(NR, "Tiga hari sebelumnya.", N(4), 0)], .4),
("S08", .3, [(NR, "Ini Laras, sebelas tahun. Dan Banyu, adiknya, enam tahun.", N(5), 0)], .4),
("S09", .2, [(NR, "Sore itu, mereka main petak umpet di kebun bambu.", N(6), 0)], .3),
("S10", .2, [(BY, "Kak, jangan pulang sebelum aku ketemu, ya!", D("b1"), 0)], .3),
("S11", .7, [(NR, "Lalu, azan maghrib terdengar. Laras takut.", N(7), 0)], .3),
("S12", .1, [(NR, "Dia lari pulang, sendirian.", N(8), 0)], .7),
("S13", .3, [(IB, "Laras, Banyu mana?", D("i1"), 0)], .3),
("S14", .6, [(LR, "Nggak tahu, Bu.", D("l3"), .5), (NR, "Laras berbohong.", N(9), 0)], .7),
("S15", .5, [(NR, "Malam itu, orang sekampung memukul panci, memanggil Banyu.", N(10), 0)], .4),
("S16", .2, [(NR, "Dari atas pohon bambu, ada yang menjawab.", N(11), .7), (PN, "Belum ketemu.", D("p2"), 0)], .9),
("S17", .3, [(MB, "Jangan dijawab. Itu bukan dia.", D("m1"), 0)], .4),
("S18", .4, [(NR, "Malam ketiga, Banyu pulang sendiri.", N(12), 0)], .5),
("S19", .1, [(IB, "Ya Allah! Anakku!", D("i2"), .2), (NR, "Ibu memeluknya, sambil menangis.", N(13), 0)], .9),
("S20", .3, [(NR, "Dan malam itu juga, ia berdiri di pojok kamar.", N(14), 0)], .3),
("S21", .2, [(PN, "Gantian, Kak. Sekarang aku yang jaga.", D("p3"), 0)], .6),
("S22", 1.1, [(NR, "Lalu, ada yang mengetuk jendela. Tiga kali.", N(15), 0)], .4),
("S23", .5, [(BY, "Kak, kok aku nggak dicari?", D("b2"), 0)], .9),
("S24", .9, [(PN, "Sepuluh.", D("p4"), 0)], 1.0),
("S25", .1, [(NR, "Laras lari ke kebun bambu.", N(16), 0)], .3),
("S26", .1, [(NR, "Ia membongkar tumpukan daun, sambil menangis.", N(17), 0)], .3),
("S27", .2, [(LR, "Maafin Kakak. Kakak yang ninggalin kamu.", D("l4"), 0)], .6),
("S28", .4, [(NR, "Dari bawah daun, sebuah tangan kecil menggenggamnya.", N(18), .35), (NR, "Masih hangat.", N(19), 0)], .7),
("S29", .3, [(NR, "Mereka pulang. Laras mengetuk pintu.", N(20), 0)], .9),
("S30", .2, [(IB, "Siapa? Anak-anakku sudah tidur.", D("i3"), 0)], .7),
("S31", .3, [(NR, "Di balik jendela, ada dua anak.", N(21), .3), (NR, "Wajahnya, wajah mereka.", N(22), 0)], .8),
("S32", 3.6, [], 0),
("S33", .4, [(NR, "Kalau sudah maghrib, berhenti main. Pulang.", N(23), 0)], .4),
("S34", .2, [(NR, "Jangan pernah meninggalkan adikmu sendirian.", N(24), 0)], .4),
("S35", .2, [(NR, "Dan kalau ada yang hilang, jujurlah. Sebelum terlambat.", N(25), 0)], .8),
("S36", 3.8, [], 0),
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
