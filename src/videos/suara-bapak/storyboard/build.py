#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dan storyboard/lembar.html dari timing.json + keterangan di bawah."""
import json, os, html
H = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(os.path.join(H, "..", "data", "timing.json")))
SEC = {1: "Pembuka", 3: "Kesorean", 9: "Panggilan", 14: "Dua suara", 19: "Duduk", 21: "Pagi", 25: "Ketukan"}
# ukuran, gambar, gerakan, cahaya, suara
K = """Medium|Foto Bapak berpita hitam di dinding|Kamera mendekat pelan, api lilin miring sendiri|Satu lilin, ruangan gelap|Detak jam, api lilin
Dekat|Arga mendadak menoleh di hutan|Mata melebar, menoleh ke kanan|Merah senja dari kiri, garis cahaya di wajah|Suara jauh samar, dengung
Lebar|Siluet Arga di depan matahari yang hampir hilang|Matahari turun, label judul menempel|Matahari besar jingga|Gong pelan, angin
Lebar|Arga turun sendirian, headlamp menyala|Berjalan, langit berubah dari jingga ke biru|Senja meredup, sorot headlamp|Langkah kaki, jangkrik
Lebar|Kenangan: Bapak dan Arga kecil di api unggun|Percikan api naik|Hangat api unggun|Api, saron lembut
Dekat|Bapak memberi pesan sambil mengangkat telunjuk|Mulut bergerak, api bergoyang di wajah|Api dari bawah, garis bulan di tepi|Api, musik mengecil
Medium|Headlamp berkedip lalu mati|Tiga kedipan, Arga memukul lampu, lalu gelap|Putih berkedip, sisa garis biru|Klik listrik, lalu senyap
Lebar|Arga meraba jalan di hutan berkabut|Kabut naik, tangan ke depan|Bulan dari belakang|Angin, ranting patah
Lebar|Jalur gelap, satu titik lampu menyala jauh di bawah|Lampu menyala mendadak, kamera maju|Titik jingga di hutan biru|Dentum rendah
Medium|Sosok Bapak memegang lampu, wajahnya masih gelap|Kepala miring pelan, wajah makin terlihat|Lampu minyak dari samping bawah|Suara Bapak tanpa gema
Detail|Tiga potongan: wajah, jaket dan sarung, cara berdiri|Potongan cepat mengikuti narator|Separuh gelap, lalu siluet penuh|Tiga ketukan jantung
Dekat|Arga menangis melihat Bapak|Air mata turun, dagu bergetar|Jingga hangat dari kanan|Piano satu nada
Lebar|Arga melangkah, tangannya hampir menyentuh|Satu langkah, kerikil jatuh ke kabut|Lampu di antara mereka, bawah kabut|Kerikil jatuh lama sekali
Dekat|Arga membeku, Bapak samar muncul di belakangnya|Sosok muncul dari gelap|Jingga di depan, putih pucat di belakang|Semua suara mati, bisikan dekat telinga
Lebar|Arga di tengah dua Bapak|Mata Arga ke kiri dan kanan|Kiri jingga, kanan biru bulan|Dengung dua nada
Sangat dekat|Peniru menerjang, senyumnya melebar|Wajah membesar, layar bergetar|Merah dari bawah, sempat padam sekejap|Hentakan, suara Bapak pecah dua
Sangat dekat|Arga sadar, kata "Arga" bertempelan|Label jatuh satu-satu|Jingga kalah oleh cahaya bulan|Detak jantung melambat
Medium|Kenangan: Bapak menggandeng Arga kecil, label "Nang"|Debu cahaya melayang|Emas terang, satu-satunya adegan paling terang|Saron, tawa jauh
Medium|Arga duduk dan memejamkan mata, bayangan Peniru mengitarinya|Bayangan hitam lewat di depan kamera|Jingga berputar, biru di tengah|Langkah mengitari, napas
Medium|Bapak menyelimutkan sarung ke bahu Arga|Tangan turun, sarung menutup, layar menggelap|Cahaya lembut dari atas|Kain, dengung hilang, hening
Lebar|Kamera mundur: Arga duduk di bibir jurang|Dari dekat ke lebar, SAR berlari|Pagi pucat|Burung, peluit SAR
Detail|Sepatu di tepi jurang, lampu Peniru tergantung di atas udara kosong|Batu jatuh, lampu berayun, kamera turun|Pagi kelabu, satu titik jingga|Batu jatuh, derit lampu
Dekat|Arga menyentuh sarung di bahunya|Mata turun, tangan naik|Matahari pagi dari kanan|Angin pelan
Medium|Ibu membuka lemari, tempat sarung kosong|Pintu lemari terbuka, garis kosong menyala|Lampu kamar, dalam lemari gelap|Derit kayu
Medium|Arga dipeluk Ibu, lalu pintu saat maghrib|Tiga ketukan, cahaya muncul di bawah pintu|Hangat, lalu ungu gelap dengan jingga di celah|Tiga ketukan pintu
Dekat|Gagang pintu turun sendiri|Gagang bergerak pelan, Arga membeku|Jingga dari celah pintu|Suara Peniru dari balik kayu
Medium|Ibu tersenyum dan membuka pintu, Arga terlambat mencegah|Pintu terbuka, Peniru terlihat, potong ke hitam|Jingga membanjiri ruangan|Derit pintu, lalu putus mendadak
Kartu akhir|Judul, slogan, logo Sandeykala, keterangan fiksi|Huruf menempel satu-satu|Redup hangat|Gong""".split("\n")
assert len(K) == len(D["shots"]) == 28
mm = lambda x: f"{int(x//60)}:{x%60:05.2f}"
R = [(s, *k.split("|"), [b for b in D["baris"] if b["shot"] == s["id"]]) for s, k in zip(D["shots"], K)]
md = ["# TREATMENT: SUARA BAPAK (final)", "", "- **Status:** ACC, sudah diproduksi", "- **Format:** 1080x1920 (9:16), 30 fps", f"- **Durasi:** {mm(D['total'])}, 28 shot. Waktu sudah final, mengikuti narasi asli (`data/timing.json`).",
      "- **Gambar:** `storyboard/bagian-1.png` sampai `bagian-4.png`, diambil dari adegan dengan cahaya sebenarnya.", "- Dibuat oleh `storyboard/build.py`; ubah isi di sana.", "", "## Aturan gaya",
      "- Cahaya bercerita: **jingga dari bawah = Peniru**, **putih kebiruan = Bapak asli**, **emas = kenangan**.", "- Peniru selalu memanggil \"Arga\", tidak punya bayangan, dan senyumnya melebar tiap kali muncul.", "- Bapak asli selalu memanggil \"Nang\". Sarung kotak hijau-merah adalah penandanya.", "- Peniru memakai sarung yang sama, supaya penonton ikut tertipu.", "- Label judul di atas mulai S03; subtitle putih di bawah tengah.", ""]
for i, (s, uk, gb, gr, ch, sn, bs) in enumerate(R, 1):
    if i in SEC: md += ["", f"## {list(SEC).index(i)+1}. {SEC[i]}", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Gerakan | Cahaya | Suara |", "|---|---|---|---|---|---|---|---|"]
    md += [f"| {s['id']} | {mm(s['mulai'])}-{mm(s['selesai'])} | {uk} | {gb} | {'<br>'.join('**'+b['tokoh']+':** '+b['teks'] for b in bs) or '-'} | {gr} | {ch} | {sn} |"]
open(os.path.join(H, "..", "TREATMENT.md"), "w").write("\n".join(md)+"\n")
h = ["<meta charset=utf-8><style>body{margin:0;background:#14110f;color:#eadfca;font:15px/1.35 'Liberation Sans',sans-serif}section{width:1320px;padding:26px}h1{font-size:27px;margin:0 0 4px}.m{color:#a8997f;margin:0 0 16px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.c img{width:100%;border-radius:6px;display:block}.h{display:flex;justify-content:space-between;font-weight:700;margin:8px 0 4px;color:#ffb866}.l{margin:3px 0;color:#fff}.x{margin:3px 0;color:#bfb199;font-size:13.5px}</style>"]
for p in range(4):
    h.append(f"<section id=b{p+1}><h1>SUARA BAPAK, storyboard {p+1}/4</h1><p class=m>{mm(R[p*7][0]['mulai'])} sampai {mm(R[min(27,p*7+6)][0]['selesai'])} | gambar dari adegan sebenarnya, belum final</p><div class=g>")
    for s, uk, gb, gr, ch, sn, bs in R[p*7:p*7+7]:
        h.append(f"<div class=c><img src=adegan/{s['id']}.jpg><div class=h><span>{s['id']} {uk}</span><span>{s['selesai']-s['mulai']:.1f} dtk</span></div>" + "".join(f"<p class=l><b>{b['tokoh']}:</b> {html.escape(b['teks'])}</p>" for b in bs) + f"<p class=x>Gerak: {gr}</p><p class=x>Cahaya: {ch}</p><p class=x>Suara: {sn}</p></div>")
    h.append("</div></section>")
open(os.path.join(H, "lembar.html"), "w").write("\n".join(h))
