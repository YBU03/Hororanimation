#!/usr/bin/env python3
"""Tulis ../TREATMENT.md dan storyboard/lembar.html dari timing.json + keterangan di bawah."""
import json, os, html
H = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(os.path.join(H, "..", "data", "timing.json")))
SEC = {1: "Pembuka", 3: "Penjaga baru", 7: "Aturan", 11: "Pembeli pojok", 16: "Lampu", 21: "Penutup"}
# ukuran, gambar, gerakan, cahaya, suara
K = """Lebar|Warung menyala sendirian di tengah alas|Kamera mundur dari bohlam, lampu berkedip sekali|Kuning bohlam, sekelilingnya biru|Jangkrik, listrik berdengung
Medium|Siang penuh pembeli, lalu malam kosong|Lampu mati sekejap, bangku itu penuh pocong|Terang siang, lalu kuning dan putih pucat|Ramai warung, lalu senyap dan hentakan
Medium|Bagas memegang botol obat di samping Ibu|Selimut naik turun, mata Bagas turun|Lampu rumah redup|Saron lembut, batuk jauh
Lebar|Bagas datang ke warung saat senja, Mbah Karso menyambut|Berjalan pelan, kamera mendekat|Senja merah|Langkah, burung sore
Dekat|Mbah Karso memberi pesan|Senyumnya hilang, matanya melebar|Senja dari kiri, garis cahaya di tepi|Suara Mbah Karso, dengung rendah
Lebar|Mbah Karso menghilang di jalan alas|Mengecil cepat, menoleh sekali|Merah meredup ke gelap|Langkah tergesa, beduk jauh
Dekat|Kertas tujuh aturan di balik pintu|Pintu terbuka, kamera turun ke bagian sobek|Kuning jatuh di kertas|Pintu berderit, kertas
Dekat|Bohlam besar bergoyang, ngengat berputar|Kertas aturan 1 naik dari bawah|Kuning penuh, berkedip di akhir|Dengung bohlam
Dekat|Gelas kopi mengepul di pojok|Bayangan muncul pelan di belakang gelas|Kuning kiri, biru di pojok|Tuang kopi, dengung naik
Medium|Bagas tertawa menunjuk kertas aturan|Kepala dan bahu berguncang|Kuning hangat, paling aman|Tawa kecil, musik ringan
Lebar|Bagas mengelap gelas, sosok gelap duduk di pojok|Mata Bagas bergeser, dua titik mata menyala|Kuning meredup ke arah pojok|Jam berdentang, angin
Dekat|Bayangan besar memesan kopi|Hanya dua titik mata yang terlihat|Hampir gelap|Suara Pocong berat, bangku berderit
Dekat|Gelas penuh, uapnya habis|Uap menipis, lalat berputar|Kuning berubah pucat|Jam berdetik, lalat
Medium|Bagas mencondongkan badan untuk bertanya|Kalimatnya terputus|Kuning di Bagas, gelap di depannya|Suara Bagas, musik menahan
Dekat|Kain kafan dan ikatan, lalu wajah Pocong|Kamera naik pelan, lalu wajah jatuh ke layar|Putih pucat dari depan|Senyap, lalu hentakan
Medium|Bohlam berkedip di samping Bagas|Mata Bagas naik ke lampu|Kuning mati menyala|Listrik putus-putus
Lebar|Dari pintu: enam pocong berbaris di jalan|Muncul dari kabut, kepala miring bergantian|Biru bulan, putih pucat|Dengung alas, angin
Lebar ke dekat|Barisan makin dekat tiap lampu mati|Empat kali gelap, empat kali lompat maju|Kuning dan gelap bergantian|Lompatan berat, listrik, jantung
Dekat|Tangan Bagas memutar bohlam, wajah pocong di sebelahnya|Tangan berputar, lalu lampu menyala penuh|Gelap, lalu kuning penuh|Ulir bohlam, napas, klik
Lebar|Jalan kosong, Bagas terpaku di depan warung|Kamera mundur, kepala menoleh kiri kanan|Kuning tenang|Hening, jangkrik kembali
Dekat|Uang koin, tanah kuburan, dan sobekan kain|Kain muncul saat tanah disebut|Kuning di atas meja|Koin, saron rendah
Medium|Bagas menatap kertas aturan, kali ini serius|Kertas diluruskan dengan tangannya|Kuning hangat, biru di tepi|Musik tenang
Lebar|Sosok berambut panjang duduk di atap|Kamera naik dari Bagas ke atap|Bulan putih di belakangnya|Tawa kuntilanak jauh
Dekat|Mata Bagas pelan-pelan naik, rambut menjuntai|Rambut turun, potong ke hitam|Pucat dari atas|Napas, tawa dekat, putus mendadak
Kartu akhir|Judul, Episode 1, Bersambung, logo Sandeykala|Huruf menempel satu-satu|Redup hangat|Gong""".split("\n")
assert len(K) == len(D["shots"]) == 25
mm = lambda x: f"{int(x//60)}:{x%60:05.2f}"
R = [(s, *k.split("|"), [b for b in D["baris"] if b["shot"] == s["id"]]) for s, k in zip(D["shots"], K)]
md = ["# TREATMENT: WARUNG TENGAH ALAS, Episode 1 (storyboard)", "", "- **Status:** naskah ACC, storyboard menunggu ACC", "- **Format:** 1080x1920 (9:16), 30 fps", f"- **Durasi:** {mm(D['total'])}, 25 shot. Waktu sudah final, mengikuti narasi asli (`data/timing.json`).",
      "- **Gambar:** `storyboard/bagian-1.png` sampai `bagian-4.png`, diambil dari adegan dengan cahaya sebenarnya.", "- Dibuat oleh `storyboard/build.py`; ubah isi di sana.", "", "## Aturan gaya",
      "- Cahaya bercerita: **kuning bohlam = aman**, **biru = alas**, **putih pucat = pembeli malam**, **merah = senja, batas waktu**.", "- Pembeli pojok hanya bayangan sampai S15. Wajah pocong baru jelas setelah kain dan ikatannya terlihat.", "- Mbah Karso tidak pernah punya bayangan. Tidak disebut di naskah: petunjuk untuk episode 4.", "- Label judul di atas mulai S03; subtitle putih di bawah tengah.", ""]
for i, (s, uk, gb, gr, ch, sn, bs) in enumerate(R, 1):
    if i in SEC: md += ["", f"## {list(SEC).index(i)+1}. {SEC[i]}", "", "| Shot | Waktu | Ukuran | Gambar | Naskah | Gerakan | Cahaya | Suara |", "|---|---|---|---|---|---|---|---|"]
    md += [f"| {s['id']} | {mm(s['mulai'])}-{mm(s['selesai'])} | {uk} | {gb} | {'<br>'.join('**'+b['tokoh']+':** '+b['teks'] for b in bs) or '-'} | {gr} | {ch} | {sn} |"]
open(os.path.join(H, "..", "TREATMENT.md"), "w").write("\n".join(md)+"\n")
h = ["<meta charset=utf-8><style>body{margin:0;background:#14110f;color:#eadfca;font:15px/1.35 'Liberation Sans',sans-serif}section{width:1320px;padding:26px}h1{font-size:27px;margin:0 0 4px}.m{color:#a8997f;margin:0 0 16px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.c img{width:100%;border-radius:6px;display:block}.h{display:flex;justify-content:space-between;font-weight:700;margin:8px 0 4px;color:#ffb866}.l{margin:3px 0;color:#fff}.x{margin:3px 0;color:#bfb199;font-size:13.5px}</style>"]
for p in range(4):
    h.append(f"<section id=b{p+1}><h1>WARUNG TENGAH ALAS Ep. 1, storyboard {p+1}/4</h1><p class=m>{mm(R[p*7][0]['mulai'])} sampai {mm(R[min(24,p*7+6)][0]['selesai'])} | gambar dari adegan sebenarnya, belum final</p><div class=g>")
    for s, uk, gb, gr, ch, sn, bs in R[p*7:p*7+7]:
        h.append(f"<div class=c><img src=adegan/{s['id']}.jpg><div class=h><span>{s['id']} {uk}</span><span>{s['selesai']-s['mulai']:.1f} dtk</span></div>" + "".join(f"<p class=l><b>{b['tokoh']}:</b> {html.escape(b['teks'])}</p>" for b in bs) + f"<p class=x>Gerak: {gr}</p><p class=x>Cahaya: {ch}</p><p class=x>Suara: {sn}</p></div>")
    h.append("</div></section>")
open(os.path.join(H, "lembar.html"), "w").write("\n".join(h))
