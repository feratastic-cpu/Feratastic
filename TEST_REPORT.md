# Test Report — MENTERI v0.2.0

**Tanggal:** 10 November 2026  
**Runtime:** Node.js v22.16.0  
**Dependency eksternal:** tidak ada

| Pemeriksaan | Hasil |
|---|---|
| Sintaks JavaScript dan build offline | PASS |
| Migrasi save v1 dan v3 ke v2 | PASS |
| Keterbukaan perdagangan dan identitas BOP | PASS |
| Transmisi suku bunga, inflasi/kurs, GWM, NPL/yield | PASS |
| Penerbitan obligasi dan fasilitas likuiditas | PASS |
| Save/load dan game over <20% | PASS |
| Stress test nilai batas | PASS |
| Timer 1× dan 3× | PASS |
| 30.000 hari simulasi sampai 21 Februari 2108 | PASS |

## Ringkasan baseline 30.000 hari
- Pertumbuhan model: 5,85%; inflasi: 2,67%; kepuasan: 82,67%.
- Kurs: Rp10.929/USD; NPL: 1,84%; indeks pasar: 66.245.
- Neraca perdagangan: +Rp813,84 juta/hari.
- Deposito: Rp5.919.878 juta; kredit: Rp5.555.213 juta.
- Likuiditas bank: Rp466.443 juta; cadangan devisa: Rp1.588.512 juta.

Angka tersebut hanya hasil skenario baseline deterministik untuk menguji kestabilan program, bukan proyeksi ekonomi.

## Batas pengujian
Harness memakai DOM tiruan dan Node.js. Visual lintas-browser, performa berbagai HP, aksesibilitas menyeluruh, dan playtest manusia belum diuji otomatis.
