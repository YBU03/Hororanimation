#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Medium ke dekat|Pak Harun terkulai di kursi, kamera naik ke selot pintu yang terkunci|Selot, tetesan air, dentum
Lebar|Pintu gulung terbuka, polisi datang, Yoga berdiri diam|Pintu gulung, jantung
Medium|Yoga dengan label nama, motor berbusa|Air, burung, saron
Medium|Ratna dengan label nama, garis polisi|Kertas, saron
Lebar|Senter menyapu ruangan, berhenti di rak cuci: satu gelas bersih|Klik, tetesan air
Dekat|Tangan korban memegang potongan foto anak perempuan berpita merah|Kertas, dentum
Medium|Ratna melirik, lalu memasukkan foto ke saku|Kertas, jantung
Lebar|Ruang belakang, Ratna dan Yoga berhadapan, lemari di belakang mereka|Gong, detak jam
Dekat|Yoga menunduk dan mengaku|Detak jam
Medium|Dari balik bahu Ratna|Detak jam
Dekat|Ratna tersenyum tipis|Dentum
Dekat|Ratna menuduh|Ketukan meja, jantung
Dekat|Yoga mengangkat wajah, kamera mendekat pelan|Riser, hentakan
Dekat|Kilas balik: gelas dicuci di bawah keran|Air, gelas
Dekat|Ratna melotot, lampu berayun, keringat|Jantung
Medium|Masa lalu: dua anak melihat bayangan di pintu, lalu Pak Harun tertawa bebas|Gong, pintu, piano
Dekat ke medium|Ratna kecil menangis, lalu menyamar dengan helm, lalu secangkir kopi|Motor, dentum
Medium|Yoga membawa kopi sambil tersenyum, Ratna mengawasi|Saron, langkah
Dekat|Ratna bertanya, suaranya goyah|Jantung
Dekat|Yoga meletakkan potongan foto anak laki-laki|Kertas, piano
Dekat|Yoga menangis dan tersenyum|Piano, saron
Dekat|Kilas balik: Yoga menggeser selot|Selot
Dekat|Dua potongan foto menyatu, air mata jatuh di atasnya|Kertas, saron, tetesan
Lebar ke dekat|Lemari berderit, ada mata di celahnya|Derit, riser, hentakan
Dekat|Lemari terbuka, Dito berdiri di dalam|Derit, napas
Medium|Dito berdampingan dengan Yoga kecil, pose yang sama|Saron
Dekat|Dito menatap kamera|Jantung, hentakan
Dekat|Tangan kecil Dito mengambil foto itu, layar gelap|Kertas, sunyi
Lebar|Foto berpindah dari Ratna kecil, ke Yoga kecil, ke Dito|Piano, saron
Dekat ke lebar|Ratna melepas lencananya, lalu ia dan Yoga berjalan keluar, Dito melihat|Piano, burung
Kartu akhir|Judul, pertanyaan, slogan Sandeykala|Gong, saron""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: TERKUNCI DARI DALAM (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: biru pucat = tempat kejadian, kuning = ruang tanya jawab, jingga = masa lalu.", "- Cerita fiksi. Tidak ada luka atau kekerasan yang diperlihatkan.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
