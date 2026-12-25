#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "suara-bapak"); SR = 24000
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
NR, BP, PN, AR = "Narator", "Bapak", "Peniru", "Arga"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .45, [(NR, "Bapak Arga sudah tiga tahun meninggal.", N(0), 0)], .35),
("S02", .1, [(NR, "Maghrib itu, suaranya memanggil Arga pulang.", N(1), 0)], .7),
("S03", .5, [(NR, "Gunung Sangkala.", N(2), 0)], .5),
("S04", .1, [(NR, "Arga turun sendirian, kesorean.", N(3), 0)], .4),
("S05", .15, [(NR, "Dulu Bapak selalu berpesan:", N(4), .25), (NR, "Kalau sudah senja, pulang.", N(5), 0)], .3),
("S06", .1, [(BP, "Kalau kesorean, duduk. Jangan jawab yang memanggil.", D("bp1"), 0)], .35),
("S07", .25, [(NR, "Tapi senternya mati.", N(6), 0)], .45),
("S08", .1, [(NR, "Kabut naik. Arga terus berjalan.", N(7, 8), 0)], .3),
("S09", .15, [(NR, "Dari bawah jalur, sebuah lampu menyala.", N(9), 0)], .4),
("S10", .15, [(PN, "Arga... ayo pulang. Ibu sudah menunggu.", D("pn1"), 0)], .3),
("S11", .1, [(NR, "Itu suara Bapak.", N(10), .15), (NR, "Jaketnya.", N(11), .2), (NR, "Caranya berdiri.", N(12), 0)], .25),
("S12", .1, [(NR, "Semuanya Bapak.", N(13), .4), (AR, "Pak... Arga kangen.", D("ar1", .09), 0)], .35),
("S13", .1, [(NR, "Arga melangkah mendekat.", N(14), 0)], .35),
("S14", .1, [(NR, "Lalu, dari belakang, ada suara lain.", N(15, 16), .6), (BP, "Nang... jangan.", D("bp2"), 0)], .7),
("S15", .1, [(NR, "Suara yang sama. Suara Bapak juga.", N(17, 18), 0)], .3),
("S16", .1, [(PN, "Jangan menoleh, Arga! Cepat ke sini!", np.concatenate([D("pn2a", .13), D("pn2b", .13)]), 0)], .3),
("S17", .2, [(NR, "Di situ Arga sadar.", N(19), .3), (NR, "Seumur hidup, Bapak tidak pernah memanggilnya Arga.", N(20, 21), 0)], .3),
("S18", .1, [(NR, "Selalu \u201cNang\u201d.", N(22, 23), 0)], .7),
("S19", .1, [(NR, "Arga duduk, lalu memejamkan mata.", N(24, 25), 0)], .3),
("S20", .1, [(NR, "Sarung hangat menyelimuti bahunya.", N(26), .3), (BP, "Tidur, Nang. Bapak jaga.", D("bp3"), 0)], .7),
("S21", .4, [(NR, "Paginya, tim SAR menemukannya di bibir jurang.", N(27, 28), 0)], .3),
("S22", .1, [(NR, "Satu langkah lagi, ia jatuh.", N(29, 30), 0)], .5),
("S23", .1, [(NR, "Di bahunya, ada sarung Bapak.", N(31, 32), 0)], .3),
("S24", .1, [(NR, "Sarung yang selama ini tersimpan di lemari Ibu.", N(33), 0)], .5),
("S25", .1, [(NR, "Arga pulang.", N(34), .35), (NR, "Esoknya, tepat maghrib, pintunya diketuk.", N(35, 36, 37), 0)], .9),
("S26", .1, [(PN, "Arga... ini Bapak. Buka pintunya.", D("pn3"), 0)], .4),
("S27", .5, [(NR, "Kalau sudah senja, pulang.", N(38, 39), 0)], 1.1),
("S28", 3.2, [], 0),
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
