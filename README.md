# ARUNIKA — Simulasi Menteri Keuangan

Prototype game simulasi ekonomi negara berbasis **HTML, CSS, dan JavaScript vanilla**. Tidak membutuhkan framework, database, akun, atau internet untuk menjalankan inti permainan. Kode inti dipisahkan menjadi modul agar lebih mudah dikembangkan dari HP maupun komputer.

## Menjalankan game

1. Ekstrak seluruh folder `menteri-simulasi`.
2. Buka `index.html` dari browser atau melalui Acode. Jangan memindahkan `index.html` saja; CSS dan tiga file JavaScript harus tetap satu folder.
3. Tekan **Terima mandat & mulai**.
4. Pada kecepatan 1×, satu hari simulasi = 20 detik nyata. Kecepatan ½×, 2×, dan 4× mengubah laju tersebut.

Apabila browser membatasi penyimpanan pada alamat `file://`, jalankan folder melalui local server. Contoh di Termux:

```bash
cd /lokasi/folder/menteri-simulasi
python -m http.server 8000
```

Lalu buka `http://127.0.0.1:8000` di browser HP. Aplikasi tidak mengirim permintaan jaringan ke layanan eksternal.

## Struktur proyek

```text
menteri-simulasi/
├── index.html       # Kerangka UI, lima layar, dialog, dan navigasi
├── styles.css       # Design system, komponen, responsivitas, aksesibilitas
├── config.js        # Data sektor, negara pembanding, dan 18 peristiwa
├── engine.js        # Mesin fiskal, makro, moneter, bank, eksternal, sosial, waktu
├── renderer.js      # Kota pixel-art, siklus siang/malam, grafik Canvas
├── app.js           # Input, navigasi, render, autosave, loop permainan
├── DESIGN_SYSTEM.md # Keputusan UX dan token desain
├── tests/           # Tes model dan inisialisasi UI berbasis Node.js
└── legacy/          # Salinan file monolitik v0.3 sebagai arsip/rujukan fitur lama
```

## Fitur yang berjalan

- **Siklus waktu berkelanjutan:** dimulai 1 Januari 2026; permainan dapat berlanjut lintas tahun selama dijalankan. Pergantian aplikasi/tab otomatis menjeda simulasi agar waktu tidak melonjak tanpa sepengetahuan pemain.
- **Sistem fiskal:** tarif pajak, pendapatan dari basis pajak penduduk, pendapatan investasi yang basisnya relatif konstan dan naik bersama indeks investasi, pendapatan lain, 12 pos APBN, defisit/surplus, kas negara, utang, dan bunga utang.
- **Penerimaan pajak:** bergantung langsung pada jumlah penduduk, basis pajak efektif, tingkat tarif, dan kepatuhan. Model menggunakan basis kalibrasi **Rp10.000 per penduduk per hari** pada tarif acuan 12% (bukan Rp10 nominal), supaya hasil pajak berada pada skala yang bisa dibandingkan dengan anggaran nasional dalam satuan Rp triliun. Nilai ini adalah parameter permainan, bukan tarif pajak resmi atau klaim mengenai rata-rata pajak warga Indonesia.
- **Pengeluaran dan pengembangan sektor:** administrasi, aparatur, pendidikan, kesehatan, infrastruktur, subsidi/bansos, pertahanan, riset, lingkungan, budaya, energi, serta pertanian. Kualitas sektor bergerak bertahap berdasarkan alokasi, bukan langsung melonjak ketika slider digeser.
- **Koordinasi bank sentral:** pemain mengirim usulan suku bunga dan Giro Wajib Minimum (GWM). Suku bunga aktual tidak berubah langsung; bank sentral menerapkan usulan setelah jeda tiga hari simulasi.
- **Pasar dan perbankan:** kurs, cadangan devisa, ekspor, impor, neraca berjalan, harga komoditas, imbal hasil obligasi, simpanan bank, kredit swasta, kapasitas kredit indikatif, NPL, dan volatilitas pasar.
- **Sosial dan kesejahteraan:** pengangguran, kemiskinan, daya beli, migrasi penduduk, tekanan pangan, tekanan hunian, ketimpangan, ketegangan sosial, dan kepuasan publik.
- **Krisis dinamis:** ada 18 peristiwa bencana, energi, pangan, pasar modal, tata kelola, kesehatan, tenaga kerja, iklim, ekspor, perlambatan global, teknologi, keamanan digital, hunian, air bersih, pengangguran muda, transportasi, tekanan bank, dan lelang obligasi. Jeda antarperistiwa menyesuaikan tekanan sosial/makro; pilihan dapat mengubah fiskal dan banyak indikator lain. Jika tenggat dilewati, konsekuensi otomatis berlaku.
- **Kondisi gagal:** kepuasan masyarakat di bawah 20/100 mengakhiri mandat; Presiden menunjuk Menteri Keuangan pengganti.
- **Negara pesaing:** negara fiktif lain memiliki siklus pertumbuhan dan inflasi sendiri. Peringkat PDB dan indikator sektor bisa berubah.
- **Kota pixel-art:** Canvas menggambar gedung, jalan, kendaraan, pejalan kaki, serta transisi siang dan malam. Pilihan layer mengubah penekanan visual. NPC/kendaraan adalah elemen visual, belum agen ekonomi/pathfinding.
- **Grafik dan autosave:** grafik PDB, pasar, dan cadangan devisa memakai Canvas. Progres tersimpan di `localStorage` perangkat/browser yang sama.

## Cara membaca model

Semua nilai adalah **simulasi fiktif**. Contoh hubungan yang sengaja dibuat eksplisit:

1. Pajak tahunan = jumlah penduduk × basis pajak efektif per orang per hari × 365 × rasio tarif × faktor kepatuhan.
2. Hasil investasi = basis pendapatan investasi × indeks investasi. Basis awalnya Rp52 triliun per tahun; indeks infrastruktur, pendidikan, energi, riset, inflasi, dan kepercayaan memengaruhi indeks investasi.
3. Bunga utang menggunakan gabungan suku bunga kebijakan (65%) dan imbal hasil obligasi (35%).
4. Defisit harian memakai kas terlebih dahulu; hanya bagian defisit yang tidak tertutup kas menambah utang. Surplus sebagian masuk kas dan sebagian membayar utang.
5. Inflasi, kurs, pasar modal, kredit, kualitas sektor, migrasi, dan kepuasan menerima pengaruh berantai. Karena itu satu kebijakan tidak pernah hanya mengubah satu indikator.

Koefisien adalah parameter gameplay dan belum dikalibrasi dengan data historis. Ini **belum model ekonometrika, bukan proyeksi fiskal Indonesia, dan bukan simulasi prediktif**. Untuk mendekati simulasi profesional, tahap berikutnya perlu memisahkan PDB riil/nominal, deflator, tax gap, struktur jatuh tempo dan mata uang utang, neraca pembayaran lengkap, kurva imbal hasil, transmisi moneter, pasar tenaga kerja sektoral, distribusi pendapatan, dan validasi terhadap data historis.

## Hubungan dengan versi sebelumnya

File monolitik `legacy/menteri_keuangan_sim_v0.3.html` disimpan utuh sebagai arsip dan pembanding; file itu tidak dihapus. Versi modular ini membawa sistem inti fiskal, makro, moneter, pasar/perbankan, sosial, peristiwa, kota, serta peringkat ke struktur berkas terpisah, tetapi bukan migrasi satu-per-satu dari setiap layar dan detail versi lama. Save dari v0.3 yang memakai localStorage key `menteri_sim_arunika_v3` juga belum diimpor otomatis; buka file legacy untuk melanjutkan save lama. Save versi modular tersimpan dengan key terpisah di browser yang sama.

## Batasan versi ini

Kota saat ini adalah ilustrasi Canvas prosedural, bukan city-builder penuh. Belum ada zoning, pembangunan gedung oleh pemain, pathfinding, agen rumah tangga/perusahaan, kecelakaan lalu lintas, audio, multiplayer, cloud save, pencapaian, controller, atau paket native Steam/Epic. Tidak tepat menyebut versi ini sudah setara standar rilis komersial Steam/Epic. Ini fondasi playable untuk iterasi sistem dan pengujian gameplay, bukan produk final.

## Tes lokal

Dengan Node.js dari folder proyek:

```bash
node tests/model.test.js
node tests/app-init.test.js
```

Tes memeriksa tanggal, total anggaran, fiskal/utang, keterkaitan bank dan eksternal, pengajuan kebijakan moneter, peristiwa dan tenggat, kepuasan publik, serta inisialisasi DOM dasar. Tes tidak menggantikan uji visual dan performa di HP Android fisik.

## Kompatibilitas dan performa

- Mobile-first, tanpa library eksternal, framework, font download, atau gambar jaringan.
- Kontrol utama menggunakan tombol dan slider berlabel; navigasi bawah punya lima tujuan dan menjaga safe-area.
- CSS menghormati `prefers-reduced-motion` dan menyediakan fokus keyboard.
- Device Pixel Ratio Canvas dibatasi 1.5; loop kota dibatasi sekitar 20 FPS, sedangkan UI diperbarui terpisah.
- `localStorage` bersifat lokal. Menghapus data browser atau berpindah perangkat tidak memindahkan save.
