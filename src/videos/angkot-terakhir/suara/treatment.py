#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dari timing.json + keterangan di bawah."""
import json, os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); D = json.load(open(os.path.join(V, "data", "timing.json")))
K = """Dekat|Layar HP: Ibu memanggil, ditolak, jadi 7 panggilan tak terjawab|Getar, nada dering, klik
Dekat|Rani kesal di pinggir jalan senja|Jangkrik
Lebar|Senja jadi malam, lampu angkot mendekat dari jauh|Beduk, mesin mendekat
Lebar|Rani duduk di antara penumpang pucat yang menunduk|Mesin dari dalam
Dekat|Kamera melewati pangkuan, semua HP menyala|Getar bergantian
Dekat|Satu layar: Rumah memanggil, lalu mendekat mendadak|Getar, hentakan
Medium|Penumpang mengangkat wajah, matanya rongga hitam|Riser, hentakan
Dekat|Rani mengetuk atap angkot|Ketukan
Lebar|Angkot melaju melewati lampu jalan|Angkot melintas
Medium|Punggung sopir, jalan gelap di depan|Suara Sopir, dentum
Dekat ke medium|Kaca spion: Rani, lalu kursi kosong; setir berputar sendiri|Riser, hentakan
Dekat|Layar HP: Ibu memanggil, baterai 1% dilingkari|Getar, bip
Dekat|Rani menjawab sambil menangis, dua penumpang membuka mata|Jantung
Medium|Ibu di depan pintu rumah yang terang|Suara telepon, piano
Lebar|Pintu geser terbuka, cahaya keluar|Pintu geser
Dekat|Tangan pucat memegang lengan Rani|Hentakan, desir
Dekat|Dimas menyodorkan kertas nomor rumah|Piano, saron
Medium|Rani menelepon, Ibu di sampingnya|Nada sambung
Dekat|Ibu Dimas memegang gagang telepon, foto anaknya di dinding|Klik, piano
Lebar|Ibu Dimas menunggu di samping telepon, tahun terus bertambah|Detak jam, piano
Medium|Rani bersandar ke Ibu, Dimas tersenyum di jendela lalu menghilang|Piano, saron
Lebar ke dekat|Angkot lewat lagi, HP di kursi kosong menyala: Rumah|Angkot melintas, getar, putus
Kartu akhir|Judul, ajakan mengabari rumah, slogan Sandeykala|Gong, saron""".split("\n"); assert len(K) == len(D["shots"])
m = lambda x: f"{int(x//60)}:{x%60:05.2f}"
o = ["# TREATMENT: ANGKOT TERAKHIR (final)", "", f"- **Format:** 1080x1920, 30 fps, {m(D['total'])}, {len(K)} shot", "- **Status:** diproduksi langsung atas permintaan, tanpa tahap papan storyboard", "- Cahaya: kuning = rumah, biru = layar HP, hijau pucat = isi angkot.", "- Tidak ada nomor telepon asli yang terbaca di layar.", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Suara |", "|---|---|---|---|---|---|"]
for s, k in zip(D["shots"], K):
    u, g, b = k.split("|"); t = "<br>".join(f"**{x['tokoh']}:** {x['teks']}" for x in D["baris"] if x["shot"] == s["id"]).replace("\u2060", "") or "-"
    o.append(f"| {s['id']} | {m(s['mulai'])}-{m(s['selesai'])} | {u} | {g} | {t} | {b} |")
open(os.path.join(V, "TREATMENT.md"), "w").write("\n".join(o)+"\n")
