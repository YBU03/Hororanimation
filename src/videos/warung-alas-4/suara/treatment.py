#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Medium|Korek menyala, Mbah Karso tersenyum di antara pembeli malam|Korek, dentum, jantung
Dekat|Bagas menunduk, bayangannya jatuh di dinding|Jantung
Lebar|Bayangan Bagas besar di dinding, di belakang Mbah Karso kosong|Hentakan
Dekat|Mbah Karso bercerita, mata sedih|Saron pelan
Medium ke dekat|Kilas balik: Karso muda, istri sakit, tangan mengambil uang|Piano, kertas
Dekat|Sobekan kertas diangkat|Kertas, riser
Dekat|Sobekan pas dengan kertas aturan, garis merah menandai|Hentakan, jantung
Dekat|Bagas mendorong uang kembali ke meja|Jantung, kertas
Dekat|Uang di tangan berubah jadi daun kering|Gemeresik daun
Dekat|Wajah Mbah Karso disinari fajar|Piano, saron
Lebar|Bayangan Mbah Karso muncul, bayangan Bagas memudar|Desir, hentakan
Lebar|Mbah Karso berjalan ke cahaya fajar lalu lenyap|Langkah, burung pagi
Medium|Pagi, Bagas lari dari warung|Langkah lari, napas
Medium|Lari di hutan dua kali, selalu sampai di warung lagi|Desir, hentakan
Lebar|Ibu di dekat jendela senja, dua gelas di meja|Piano
Dekat|Ibu memeluk foto Bagas, air mata jatuh|Piano, saron
Lebar|Anak muda datang ke warung saat senja|Gong pelan, langkah
Medium|Pemilik menoleh: Bagas yang sudah tua|Dentum, saron
Dekat|Bagas Tua mengangkat telunjuk|Dengung
Lebar ke dekat|Bagas Tua pergi, di tanah hanya ada bayangan si anak muda|Beduk, dentum
Lebar|Malam, penjaga baru, bangku terisi hantu|Angin, listrik, tawa
Dekat|Tangan tua menyobek aturan tujuh, lampu mati|Sobekan, klik
Kartu akhir|Judul, Episode 4, Tamat, slogan Sandeykala|Gong, saron""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: WARUNG TENGAH ALAS, Episode 4 (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: kuning = aman, putih pucat = Kuntilanak, ungu = Perempuan, bara = Genderuwo, emas = uang, fajar = bebas.", "- Uang kertas dirancang sendiri, bukan tiruan uang asli.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
