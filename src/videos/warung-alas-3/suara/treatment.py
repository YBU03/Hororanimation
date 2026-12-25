#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Lebar|Sosok besar memenuhi pintu, Bagas kecil di depannya|Langkah berat, geraman
Dekat|Genderuwo menunduk masuk, wajahnya muncul dari gelap|Langkah, gelas bergetar
Medium|Tiga bangku disatukan, Bagas mundur|Bangku digeser
Dekat|Badan berbulu menduduki bangku, kayu melengkung dan retak|Kayu berderit
Dekat|Genderuwo memesan|Suara Genderuwo
Dekat ke lebar|Minum dari teko, lalu hilang meninggalkan jejak kaki|Tuangan, desir
Dekat|Tumpukan uang di meja|Saron, kertas
Medium|Bagas terkejut melihat jumlahnya|Jantung
Dekat|Aturan enam ditandai|Kertas, dentum
Dekat|Tangan Bagas mengambil dua koin|Koin
Dekat|Telepon bergetar di meja|Getar telepon
Medium|Bagas menerima telepon, Ibu terbaring dengan botol obat kosong|Suara Tetangga, piano
Medium|Bagas menatap uang, kamera mendekat pelan|Detak jam
Dekat|Bisikan Bagas, matanya melirik|Napas
Dekat|Selembar, selembar lagi, lalu semuanya|Kertas, jantung
Dekat|Jarum jam berhenti, cahaya memucat|Detak lalu hening
Lebar|Bangku terisi satu per satu tiap lampu berkedip|Listrik, dentum
Dekat|Pocong, Kuntilanak, Perempuan|Tawa jauh, desir
Lebar|Semua membelakangi, lalu serentak menghadap Bagas|Riser, hentakan
Medium|Bagas memeluk uang di antara dua bayangan|Piano
Dekat|Bohlam berkedip lalu padam|Listrik, klik
Lebar|Gelap, pasangan mata bermunculan|Tetes, jantung
Dekat|Wajah Mbah Karso samar di gelap|Suara Mbah Karso
Medium|Korek menyala, Mbah Karso tersenyum di antara pembeli malam|Korek, riser, putus
Kartu akhir|Judul, Episode 3, Bersambung ke Episode Terakhir|Gong""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: WARUNG TENGAH ALAS, Episode 3 (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: kuning = aman, putih pucat = Kuntilanak, ungu = Perempuan, bara = Genderuwo, emas = uang.", "- Uang kertas dirancang sendiri, bukan tiruan uang asli.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
