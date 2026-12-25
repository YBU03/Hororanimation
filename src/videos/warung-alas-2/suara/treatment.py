#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Dekat ke lebar|Kuntilanak tertawa di atap, kamera turun ke Bagas|Tawa, papan atap
Dekat|Mata Bagas naik pelan|Jantung, napas
Dekat|Sehelai rambut masuk ke gelas kopi|Tetes, desir
Dekat|Rambut turun makin banyak dan merayap di meja|Gesekan rambut, dentum
Medium|Bagas menunduk ke meja|Desir, ketukan
Medium|Wajah terbalik turun di atas kepala Bagas yang memejamkan mata|Suara Ibu bergema
Dekat|Mata Bagas melebar, air mata jatuh|Dentum pelan
Medium|Ibu tertidur di rumah|Piano, saron
Medium|Bagas memejamkan mata, rambut tertarik ke atas|Tawa menjauh
Medium|Kelopak mata terbuka, Perempuan sudah berdiri di depan|Senyap, hentakan
Dekat|Wajah Perempuan, senyumnya melebar pelan|Saron tinggi
Medium|Perempuan memesan kopi|Suara Perempuan
Dekat|Aturan tiga ditandai|Kertas
Dekat|Perempuan minum, kopi menetes dari balik gaunnya|Tetesan
Medium|Bagas melirik gelas yang utuh|Jantung
Medium|Perempuan berdiri dan berbalik, rambut menutup punggungnya|Dengung naik
Dekat|Pantulan punggungnya di teko, celah gelap terbuka|Jantung, riser
Dekat|Handuk menutup teko|Whoosh, ketukan
Dekat|Perempuan berbisik di telinga Bagas|Suara Perempuan
Lebar ke dekat|Perempuan memudar, tinggal koin dan melati|Koin
Medium|Bagas menghela napas di samping teko tertutup|Piano
Lebar|Asap dan cahaya bara mendekat dari alas|Api, burung subuh
Dekat|Aturan lima ditandai|Langkah berat jauh
Medium|Bagas mencari kursi, hanya ada bangku kecil|Gelas bergetar
Lebar|Sosok besar memenuhi pintu, mata dan taring menyala|Tiga langkah berat, geraman, putus
Kartu akhir|Judul, Episode 2, Bersambung, logo Sandeykala|Gong""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: WARUNG TENGAH ALAS, Episode 2 (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: kuning = aman, putih pucat = Kuntilanak, ungu = Perempuan, bara = yang besar.", "- Celah di punggung hanya terlihat sebagai pantulan, tanpa darah.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
