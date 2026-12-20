# Aturan menulis proyek (JSON)

Untuk gaya motion 1.1 dan layer kustom, baca `FORMAT-DAN-PERFORMA.md`. Aturan di bawah berasal dari proyek doodle lama dan berlaku pada field yang sama.

Struktur: lihat `projects/langit.json` (terbukti) — jangan mengubah nama
kunci. Batasan ditegakkan render; langgar = render menolak dengan pesan.

- `title`: judul film, ≤ 44 karakter. Muncul sebagai kop kecil tiap adegan.
- `slots`: detik per adegan. Standar 11. Rentang sah 5–30.
- Tiap adegan:
  - `visual`: nama ilustrasi yang ADA di `scripts/visual.mjs`
    (`cup, tank, heat, basket, drop, sun, spectrum, scatter, day, sunset, mars`)
    atau ilustrasi baru yang kamu tambahkan sendiri ke tabel `drawings`.
  - `tag`: label adegan huruf kapital, ≤ 32 karakter. Muncul di kartu
    pembuka dan di atas judul — tulis pendek dan gagah ("HAMBURAN RAYLEIGH").
  - `title`: TEPAT 2 baris, tiap baris ≤ 26 karakter. Ini bintangnya:
    baris kedua tampil paling besar di kartu pembuka. Buat baris kedua
    kata terkuat adegan itu. Hindari kata > 12 huruf bila bisa.
  - `caption`: satu kalimat pendukung, ≤ 57 karakter.
  - `accent`: warna `#RRGGBB` per adegan — satu warna terang yang
    membedakan adegan (biru, teal, jingga, ungu...). Latar tetap hijau
    gelap studio; aksen adalah identitas adegan.
  - `voice`: naskah narasi. Patokan suara natural ±2 kata/detik:
    untuk slot 11, tulis 18–22 kata (maks hasil sintesis 10,2 detik,
    ditegakkan render). Kalimat mengalir, bukan daftar.
  - `voiceEn`: hanya perlu bila memakai `--voice flite` (demo Inggris).

Jumlah adegan standar 6 (film ±66 detik). Untuk film 1 menit pakai
5–6 adegan; jangan memadatkan naskah demi mengejar jumlah adegan.
