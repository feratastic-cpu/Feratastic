# Design System — ARUNIKA

## Arah produk

**Genre:** strategy / city & economic simulation.  
**Pengalaman utama:** pemain bertindak sebagai Menteri Keuangan dan harus membaca hubungan antara APBN, inflasi, pertumbuhan, pasar, kualitas layanan publik, serta kepercayaan masyarakat.  
**Arah visual:** dashboard strategi yang tenang dan padat informasi, dipasangkan dengan kota pixel-art sebagai jangkar emosional. Dashboard tidak dibuat seperti aplikasi perbankan biasa: status, risiko, dan keputusan harus terbaca dalam hitungan detik.

## Hierarki layar

1. **Ikhtisar negara:** empat KPI paling menentukan, kota aktif, neraca APBN, grafik PDB/pasar, tekanan ekonomi, dan log kabinet.
2. **APBN & anggaran:** ringkasan pendapatan/belanja/defisit, slider anggaran sektor, dan tarif pajak.
3. **Kebijakan ekonomi:** instrumen suku bunga bank sentral, instrumen fiskal pendamping, indikator respons.
4. **Pasar & perbankan:** kurs, cadangan devisa, perdagangan luar negeri, obligasi, simpanan, kredit, NPL, dan indikator tekanan sosial.
5. **Peringkat negara:** peringkat PDB dan indeks sektor pembangunan.
6. **Lapisan keputusan:** peristiwa dengan konsekuensi, pilihan, dan batas hari; simulasi dapat dijeda dari dialog tersebut.

## Token visual

| Token | Nilai | Fungsi |
|---|---|---|
| `--bg` | `#10191f` | Latar utama |
| `--bg-deep` | `#0c1318` | Sidebar / area paling dalam |
| `--surface` | `#17232b` | Panel utama |
| `--surface-2` | `#1c2a33` | Surface interaktif sekunder |
| `--surface-3` | `#22333d` | Hover / elemen bertingkat |
| `--line` | `#2b3c46` | Garis pemisah dan kontur |
| `--text` | `#edf3ef` | Teks utama |
| `--muted` | `#a0b1b6` | Teks sekunder |
| `--accent` | `#b7d6a8` | CTA, progres positif, fokus |
| `--gold` | `#e1b975` | Risiko fiskal / peringatan |
| `--red` | `#e38d86` | Keadaan kritis / penurunan |

**Tipografi:** System UI / Segoe UI / Arial sebagai fallback UI; system monospace / Consolas / Courier New untuk nilai, tanggal, angka fiskal, dan label teknis. Font tidak diunduh dari jaringan.

**Radius:** 14 px panel, 9 px kontrol.  
**Ritme jarak:** basis 4/8 px; padding panel 14–19 px; jarak antar panel 10–14 px.  
**Ikon:** simbol sederhana dari glyph / elemen vektor CSS; tidak memakai emoji untuk navigasi.

## Responsivitas

- Desktop: sidebar tetap, KPI 4 kolom, kota dan APBN berdampingan, grafik dan risiko dalam grid.
- Tablet: navigasi menyempit, KPI menjadi 2 kolom, panel APBN dapat bertumpuk.
- Ponsel: bottom navigation 5 item, konten satu kolom, KPI 2 kolom, slider sektor tetap dapat digeser, tabel ranking memakai scroll horizontal yang terisolasi. Layar pasar memakai kartu empat kolom pada desktop dan dua kolom pada ponsel.
- Lanskap ponsel: bottom navigation disembunyikan saat tinggi layar sangat pendek agar viewport konten lebih luas.

## Interaksi dan aksesibilitas

- Semua navigasi dan keputusan memakai tombol semantik; slider punya label yang terlihat/terprogram.
- Status simulasi menggunakan label dan ikon, bukan warna saja.
- Fokus keyboard terlihat; dialog mengumumkan peristiwa melalui live region.
- Modal kejadian menyediakan kontrol untuk menjeda waktu.
- Animasi transisi menghormati `prefers-reduced-motion`.
- Kontrol utama di ponsel diperbesar; navigasi bawah menjaga ruang safe-area.
- Kanvas kota memiliki deskripsi alternatif; grafik memiliki label aksesibel.

## Performa

- Vanilla JS, tanpa framework/chart library, tanpa gambar eksternal.
- Canvas prosedural untuk kota dan grafik; device pixel ratio dibatasi 1.5.
- Simulasi ekonomi hanya menghitung satu langkah per hari game; refresh UI dan render kota dipisahkan.
- Data disimpan lokal; tidak ada request jaringan untuk menjalankan game.

## Prinsip gameplay yang divisualisasikan

- **Angka adalah konsekuensi:** perubahan tarif pajak, alokasi belanja, dan suku bunga memengaruhi banyak metrik, tidak sekadar mengubah label.
- **Tidak ada solusi gratis:** subsidi menahan tekanan biaya hidup tetapi membebani anggaran; pajak menambah penerimaan tetapi dapat menghambat aktivitas; bunga tinggi menekan inflasi tetapi memperketat kredit.
- **Waktu adalah tekanan:** keputusan punya deadline dalam hari game, sementara pemain dapat menjeda simulasi.
- **Dunia bergerak:** negara pesaing memiliki pertumbuhan sendiri; posisi pemain dapat naik atau turun.
- **Kegagalan terukur:** kepuasan publik di bawah 20 mengakhiri masa jabatan.

## Catatan implementasi

Panduan UI/UX Pro Max yang tersedia di proyek digunakan sebagai rujukan untuk aksesibilitas, ukuran target sentuh, hierarki, performa, responsive layout, pengurangan motion, dan konsistensi token. File distribusi materi yang tersedia tidak menyertakan direktori tool pencarian `search.py`, sehingga dokumen ini tidak mengklaim telah melakukan query pada basis data penuh skill.
