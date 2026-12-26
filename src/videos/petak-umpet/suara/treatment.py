#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Medium|Anak berdiri menghadap pojok kamar gelap, berhitung|Detak jam, jangkrik, desir
Lebar|Laras melihat dari tempat tidur|Dengung
Dekat|Laras memanggil|Jantung
Dekat|Anak itu menoleh, tersenyum terlalu lebar|Riser, hentakan
Medium ke dekat|Kamera turun dari wajah ke kaki yang terbalik|Dentum
Dekat|Laras ketakutan, menarik selimut|Jantung
Lebar|Kebun bambu senja, tulisan tiga hari lalu|Gong, burung
Medium|Laras dan Banyu bergandengan, label nama dan umur|Saron
Lebar|Laras menutup mata di batang bambu, Banyu lari bersembunyi|Langkah, bambu berderit
Dekat|Banyu mengintip dari balik bambu|Burung
Dekat|Langit berubah gelap, Laras membuka mata|Beduk
Lebar|Laras lari melewati bambu|Langkah lari, napas
Medium|Ibu di pintu rumah yang terang|Jangkrik
Dekat|Laras membuang muka, air mata|Dentum, jantung
Medium|Warga membawa obor dan memukul panci|Panci
Lebar ke dekat|Sosok kecil menempel di atas bambu, matanya jadi hitam|Bambu berderit, riser, hentakan
Dekat|Mbah Darmi memberi peringatan|Api obor
Lebar|Banyu berdiri sendiri dalam kabut|Desir, angin
Medium|Ibu memeluknya, ia membuka mata dan tersenyum|Piano terputus, dentum
Lebar|Kembali ke pojok kamar|Detak jam
Dekat|Peniru bicara, matanya jadi hitam|Dentum, jantung
Dekat|Telapak tangan mengetuk kaca jendela|Tiga ketukan
Dekat|Banyu asli di balik kaca, kotor dan menangis|Angin, saron
Lebar ke dekat|Hening di pojok, lalu wajah Peniru|Sunyi, hentakan
Lebar|Laras lari ke kebun bambu|Langkah lari, napas
Medium|Laras membongkar daun|Daun, piano
Dekat|Laras meminta maaf|Piano, saron
Dekat|Tangan kecil keluar dari daun dan menggenggam, cahaya jadi hangat|Daun, saron
Lebar|Laras dan Banyu di depan pintu rumah|Tiga ketukan
Dekat|Pintu tertutup, bayangan kaki lewat di celah bawah|Suara Ibu dari dalam, dentum
Dekat|Dua anak yang sama di jendela, matanya jadi hitam|Riser, hentakan
Medium ke dekat|Pintu terbuka, Ibu tersenyum, kamera turun ke kakinya yang terbalik|Pintu, jantung, putus
Lebar|Senja: Ibu memanggil anak-anak pulang|Piano, burung
Medium|Laras menggandeng Banyu|Piano
Lebar ke dekat|Sandal kecil tertinggal di kebun bambu|Angin, saron
Kartu akhir|Judul, pertanyaan, slogan Sandeykala|Gong, saron""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: PETAK UMPET (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: jingga = sebelum maghrib, biru = malam, kuning = rumah, hijau pucat = Peniru.", "- Cerita fiksi. Tidak ada luka atau kekerasan yang diperlihatkan.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
