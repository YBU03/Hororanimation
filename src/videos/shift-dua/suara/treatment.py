#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Dekat|Foto gajian: Wati melambai di antara temannya|Jepret kamera, saron
Medium|Wati tertawa di mesin jahit bersama Sari|Mesin jahit, obrolan
Lebar|Sari naik motor saat senja|Motor mendekat, beduk
Lebar|Wati pucat berdiri di mulut gang, bendera kuning samar di pinggir|Jangkrik, desir
Dekat|Sari bertanya|Motor diam
Dekat|Wati menjawab, napasnya berembun|Jantung, dengung
Medium|Wati duduk di boncengan, matanya lurus ke depan|Motor
Lebar|Bayangan motor di tembok hanya satu orang|Motor, dentum
Lebar|Barisan karyawan di ruang jahit, jam tujuh|Bel, lampu berdengung
Dekat|Pak Hadi membaca absen|Lampu berdengung
Dekat|Wati menjawab lalu tersenyum, lampu berkedip|Jantung, desir
Medium|Wati di mesinnya, lampu di atasnya meredup|Mesin jahit, listrik
Lebar|Sari dan Wati dari belakang di lorong toilet, Wati tidak melangkah|Langkah satu orang, pintu
Medium|Cermin hanya memantulkan Sari|Tetes air, hentakan
Dekat|Layar HP: Telepon, lalu Kel. Wati|Getar, nada dering
Dekat|Pak Hadi menerima telepon, wajahnya berubah|Suara telepon, dentum
Dekat|Daftar absen: nama Wati sudah dicentang|Coretan, desir
Dekat|Pak Hadi bertanya|Jantung
Dekat|Sari menunjuk|Jantung
Medium ke dekat|Wati di belakang Pak Hadi, matanya jadi rongga hitam|Jantung, riser, hentakan
Lebar|Lampu dan mesin mati berurutan, Wati di ujung ruangan|Saklar, dentum
Dekat ke medium|Satu menjerit, lalu semuanya|Jeritan
Lebar|Empat karyawan jatuh satu per satu|Tubuh jatuh
Dekat ke medium|Sari sadar; kilas balik bendera kuning di gang|Napas, gong
Medium|Kalender sampai 40, mesin menyala sendiri|Detak, mesin jahit
Medium|Karyawan berdoa dengan lilin, lampu kembali terang|Piano, saron
Medium|Anak baru datang|Mesin jahit
Dekat|Sari bertanya|Dengung
Dekat|Wati muncul di belakang anak baru, tersenyum|Hentakan, jantung
Medium|Wati sendirian di mesinnya, menangis|Piano
Lebar|Wati tersenyum lalu menghilang dalam cahaya|Piano, saron
Medium|Foto gajian berkedip, Wati hilang dari foto, mesin menyala|Listrik, hentakan, mesin jahit
Kartu akhir|Judul, ajakan berdoa, slogan Sandeykala, catatan penyamaran|Gong, saron""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: SHIFT DUA (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: kuning = hidup, hijau neon = pabrik, biru pucat = Wati yang sudah pergi.", "- Nama tokoh dan tempat disamarkan. Tidak ada kedipan layar penuh yang cepat.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
