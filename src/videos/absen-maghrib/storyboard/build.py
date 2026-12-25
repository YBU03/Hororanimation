#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dan storyboard/lembar.html dari timing.json + keterangan di bawah."""
import json, os, html
H = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(os.path.join(H, "..", "data", "timing.json")))
SEC = {1: "Pembuka", 3: "Kelayaban", 6: "Absen", 13: "Pulang", 21: "Absen lagi"}
# ukuran, gambar, gerakan, cahaya, suara
K = """Lebar|Langgar menyala saat senja, santri berjalan masuk|Kamera mendekat, lampu langgar berkedip|Senja merah, jendela emas|Jangkrik, beduk jauh
Medium|Barisan santri dari belakang, satu anak mengangkat tangan|Lampu mati sekejap, kepala anak itu sudah menghadap kita|Emas, lalu hijau pucat|Listrik berdengung, hentakan
Medium|Dimas pamit membawa buku, Ibu melambai|Mata Dimas melirik ke luar, label judul menempel|Lampu rumah dan senja di pintu|Saron lembut
Medium|Dimas dan Raka masuk kebun bambu, sarung disampirkan|Berjalan sambil tertawa|Matahari dari belakang bambu|Langkah, daun bambu
Medium|Mereka jongkok menonton HP, langgar kecil di kejauhan|Tertawa, dua titik mata menyala di belakang|Cahaya HP dari bawah, senja padam|Beduk, tawa, ranting patah
Dekat|Pengeras suara langgar di bawah bulan|Gelombang suara keluar|Biru malam|Dengung pengeras suara
Medium|Ustaz membuka buku absen|Menatap barisan, memanggil|Lampu langgar|Suara Ustaz bergema
Medium|Dimas dan Raka berhenti tertawa|Wajah berubah, Raka menoleh ke Dimas|Cahaya HP redup, hijau merambat|"Hadir" dari kejauhan, lalu senyap
Dekat|Dimas memegang dadanya sendiri|Raka mundur pelan ke gelap|Bulan dari kiri, hijau dari kanan|Jantung, napas
Lebar|Dimas berlari, lalu matanya mengintip di celah|Bambu lewat di depan kamera, potong ke mata|Biru, lalu segaris emas|Lari, napas ditahan
Lebar|Dari jendela: seorang anak duduk di tempat Dimas|Kamera masuk lewat jeruji|Lampu emas, hijau hanya di anak itu|Dengung naik
Dekat|Sosok menoleh, wajahnya wajah Dimas|Diam, lalu senyum melebar terlalu lebar|Emas padam, hijau dari bawah|Senyap, derit, dentum
Lebar|Dimas lari, Sosok melambai di belakang, lalu gagang terkunci|Lari, tangan mengguncang gagang|Bulan biru, segaris cahaya di bawah pintu|Lari, gagang diguncang
Medium|Dimas menggedor pintu|Tangan memukul, dua titik mata di belakang|Biru malam dan celah pintu|Gedoran
Medium|Ibu menjawab dari dalam, Sosok duduk di meja makan|Sosok miring dan tersenyum di belakang Ibu|Lampu rumah, hijau di sudut|Jam dinding, dentum pelan
Lebar|Dari jendela: Ibu menyuapi Sosok|Suapan naik turun, Sosok menatap ke kita|Emas, hijau menyala mendadak|Sendok, dengung
Dekat|Ibu di balik kaca, ragu|Sosok muncul di balik bahunya|Separuh emas, separuh biru|Musik menahan
Dekat|Dimas gemetar, kertas "BOLOS" menempel|Senin, Selasa, Rabu, Kamis jatuh satu-satu|Biru dingin|Kertas, jantung
Medium|Dimas berdoa, Sosok memudar di jendela|Cahaya membesar dari tangan Dimas|Emas mengalahkan hijau|Isi doa tidak diperdengarkan, hanya musik
Medium|Lampu padam, lalu kursi kosong berisi sarung|Lampu bergoyang, Ibu tersadar|Gelap total, lalu emas|Klik, hening, lampu berderit
Lebar|Dimas mengaji di barisan paling depan|Mengangguk pelan|Terang hangat, paling aman|Saron, suasana langgar
Medium|Ustaz memanggil, Dimas mengangkat tangan|Potong bolak-balik|Terang hangat|Suara tanpa gema seram
Lebar|Tempat duduk Raka kosong|Dimas melirik, kamera bergeser|Emas meredup, biru di alas kosong|Musik berhenti
Dekat|Alas Raka, bayangan muncul sendiri|Lampu berkedip, noda gelap membesar|Hijau dari alas|Hening panjang, listrik
Dekat|Dimas membeku, Sosok berwajah Raka di belakangnya|Mata Dimas bergeser, senyum melebar|Hijau memenuhi kanan|"Hadir", hentakan
Lebar|Barisan dari belakang, lalu semua kepala menghadap kita|Lampu mati sekejap, potong ke hitam|Emas, lalu hijau penuh|Dengung naik, putus mendadak
Kartu akhir|Judul, slogan, logo Sandeykala, keterangan fiksi|Huruf menempel satu-satu|Redup hangat|Gong""".split("\n")
assert len(K) == len(D["shots"]) == 27
mm = lambda x: f"{int(x//60)}:{x%60:05.2f}"
R = [(s, *k.split("|"), [b for b in D["baris"] if b["shot"] == s["id"]]) for s, k in zip(D["shots"], K)]
md = ["# TREATMENT: ABSEN MAGHRIB (Storyboard v1)", "", "- **Status:** menunggu ACC storyboard", "- **Format:** 1080x1920 (9:16), 30 fps", f"- **Durasi:** {mm(D['total'])}, 27 shot. Waktu sudah final, mengikuti narasi asli (`data/timing.json`).",
      "- **Gambar:** `storyboard/bagian-1.png` sampai `bagian-4.png`, diambil dari adegan dengan cahaya sebenarnya.", "- Dibuat oleh `storyboard/build.py`; ubah isi di sana.", "", "## Aturan gaya",
      "- Cahaya bercerita: **hijau pucat = Sosok**, **emas = rumah dan langgar yang aman**, **biru = luar rumah selepas maghrib**.", "- Sosok tidak berkedip, tidak punya bayangan, dan senyumnya melebar tiap kali muncul.", "- Sosok tidak pernah membaca doa atau ayat. Isi doa Dimas tidak diperdengarkan. Azan ditandai bunyi beduk saja.", "- Label judul di atas mulai S03; subtitle putih di bawah tengah.", ""]
for i, (s, uk, gb, gr, ch, sn, bs) in enumerate(R, 1):
    if i in SEC: md += ["", f"## {list(SEC).index(i)+1}. {SEC[i]}", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Gerakan | Cahaya | Suara |", "|---|---|---|---|---|---|---|---|"]
    md += [f"| {s['id']} | {mm(s['mulai'])}-{mm(s['selesai'])} | {uk} | {gb} | {'<br>'.join('**'+b['tokoh']+':** '+b['teks'] for b in bs) or '-'} | {gr} | {ch} | {sn} |"]
open(os.path.join(H, "..", "TREATMENT.md"), "w").write("\n".join(md)+"\n")
h = ["<meta charset=utf-8><style>body{margin:0;background:#14110f;color:#eadfca;font:15px/1.35 'Liberation Sans',sans-serif}section{width:1320px;padding:26px}h1{font-size:27px;margin:0 0 4px}.m{color:#a8997f;margin:0 0 16px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.c img{width:100%;border-radius:6px;display:block}.h{display:flex;justify-content:space-between;font-weight:700;margin:8px 0 4px;color:#ffb866}.l{margin:3px 0;color:#fff}.x{margin:3px 0;color:#bfb199;font-size:13.5px}</style>"]
for p in range(4):
    h.append(f"<section id=b{p+1}><h1>ABSEN MAGHRIB, storyboard {p+1}/4</h1><p class=m>{mm(R[p*7][0]['mulai'])} sampai {mm(R[min(26,p*7+6)][0]['selesai'])} | gambar dari adegan sebenarnya, belum final</p><div class=g>")
    for s, uk, gb, gr, ch, sn, bs in R[p*7:p*7+7]:
        h.append(f"<div class=c><img src=adegan/{s['id']}.jpg><div class=h><span>{s['id']} {uk}</span><span>{s['selesai']-s['mulai']:.1f} dtk</span></div>" + "".join(f"<p class=l><b>{b['tokoh']}:</b> {html.escape(b['teks'])}</p>" for b in bs) + f"<p class=x>Gerak: {gr}</p><p class=x>Cahaya: {ch}</p><p class=x>Suara: {sn}</p></div>")
    h.append("</div></section>")
open(os.path.join(H, "lembar.html"), "w").write("\n".join(h))
