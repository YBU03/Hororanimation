#!/usr/bin/env python3
"""Susun narator + dialog per adegan -> vokal.wav dan ../data/timing.json. Butuh numpy + ffmpeg."""
import json, os, subprocess
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, "..", "..", "..", "..", "public", "audio", "shift-dua"); SR = 24000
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
NR, SR_, WT, HD, TL, AB = "Narator", "Sari", "Wati", "Pak Hadi", "Penelepon", "Anak Baru"
# (id, jeda depan, [(tokoh, teks, suara, jeda sesudah)], sisa)
S = [
("S01", .4, [(NR, "Sabtu, hari gajian. Kami masih sempat foto bareng Wati.", N(1), 0)], .4),
("S02", .2, [(NR, "Minggu malam, ia masih masuk kerja. Sehat. Masih bercanda.", N(2), 0)], .4),
("S03", .4, [(NR, "Senin, habis maghrib, Sari menjemput Wati seperti biasa.", N(3), 0)], .3),
("S04", .3, [(NR, "Wati sudah berdiri di depan gang. Diam.", N(4), 0)], .4),
("S05", .15, [(SR_, "Kamu kenapa diam?", D("s1"), 0)], .3),
("S06", .5, [(WT, "Dingin.", D("w1"), 0)], .6),
("S07", .3, [(NR, "Ia naik ke boncengan.", None, 0)], 0),
("S08", 0, [(NR, "Tapi motornya, tidak terasa bertambah berat.", None, 0)], .6),
("S09", .4, [(NR, "Jam tujuh malam, shift dua masuk.", N(6), .2), (NR, "Pak Hadi mengabsen satu per satu.", N(7), 0)], .3),
("S10", .2, [(HD, "Wati?", D("h1"), 0)], .5),
("S11", .5, [(WT, "Hadir.", D("w2"), 0)], .7),
("S12", .2, [(NR, "Ia duduk di mesinnya, seperti biasa.", N(8), 0)], .4),
("S13", .2, [(NR, "Lalu minta ditemani Sari ke kamar mandi.", N(9), 0)], .3),
("S14", 3.4, [], 0),
("S15", .5, [(NR, "Jam delapan, telepon Pak Hadi berbunyi.", N(10), .2), (NR, "Dari keluarga Wati.", N(11), 0)], .3),
("S16", .3, [(TL, "Pak, Wati sudah meninggal. Tadi sore, jam lima.", D("t1"), 0)], .6),
("S17", .2, [(NR, "Di daftar absen, nama Wati sudah dicentang.", N(12), 0)], .5),
("S18", .3, [(HD, "Wati di mana?", D("h2"), 0)], .4),
("S19", .3, [(SR_, "Itu, Pak. Di belakang Bapak.", D("s2"), 0)], .3),
("S20", 3.2, [], 0),
("S21", .3, [(NR, "Semua mesin mati bersamaan.", N(13), 0)], .5),
("S22", .3, [(NR, "Satu menjerit. Lalu semuanya.", N(14), 0)], .5),
("S23", .1, [(NR, "Satu per satu, mereka jatuh pingsan.", N(15), 0)], .6),
("S24", .4, [(NR, "Sari baru ingat.", N(16), .25), (NR, "Di depan gang Wati tadi, ada bendera kuning.", N(17), 0)], .8),
("S25", .3, [(NR, "Empat puluh hari, mesin itu menyala sendiri.", N(18), 0)], .5),
("S26", .3, [(NR, "Setiap malam, kami kirim doa.", N(19), .25), (NR, "Lama-lama, pabrik kembali tenang.", N(20), 0)], .5),
("S27", .3, [(NR, "Sampai suatu malam, ada anak baru.", N(21), 0)], .3),
("S28", .2, [(SR_, "Kamu ke kamar mandi, sendirian?", D("s3"), 0)], .3),
("S29", .3, [(AB, "Enggak, Kak. Sama Mbak Wati.", D("a1"), 0)], 1.2),
("S30", .4, [(NR, "Mungkin ia belum tahu, kalau ia sudah pergi.", N(22), 0)], .6),
("S31", .3, [(NR, "Doakan mereka, yang sudah pulang lebih dulu.", N(23), 0)], .8),
("S32", 4.9, [], 0),
("S33", 3.8, [], 0),
]
# kalimat 5 dipotong di jeda terpanjang: naik motor | tidak bertambah berat
_y = N(5); _h = SR//100; _r = np.array([np.sqrt((_y[i:i+_h]**2).mean()) for i in range(0, len(_y)-_h, _h)]); _z = _r < .012; _best = (0, 0); _k = 0
for _i, _v in enumerate(list(_z)+[False]):
    if _v: _k += 1
    else:
        if _k > _best[0] and 40 < _i < len(_r)*.65: _best = (_k, _i-_k//2)
        _k = 0
_c = _best[1]*_h; print("potong n05", _best[0]*10, "ms di", round(_c/SR, 2)); _p = [_y[:_c], _y[_c:]]
E = {'S05': 0.5, 'S06': 0.7, 'S08': 0.4, 'S09': 0.3, 'S10': 0.7, 'S11': 0.6, 'S12': 0.9, 'S13': 0.4, 'S15': 0.4, 'S18': 0.7, 'S19': 0.5, 'S21': 0.7, 'S22': 0.4, 'S23': 0.6, 'S25': 1, 'S26': 0.5, 'S27': 0.6, 'S28': 0.4, 'S29': 0.6, 'S30': 0.6, 'S31': 0.8} # jeda tegang tambahan di akhir adegan
S = [(a, b, [(w, x, (_p[0] if a == "S07" else _p[1]) if y is None else y, g) for w, x, y, g in c], d+E.get(a, 0)) for a, b, c, d in S]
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
