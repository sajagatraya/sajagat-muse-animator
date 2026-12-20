# Changelog

## ANIMATOR 1.4.0 — 2026-12-16

- Tiga gaya editorial, cahaya berlapis, tipografi serif dan komposisi reverse.
- Full HD 24 fps diraster pada resolusi final dengan Rec.709 dan CRF 16.
- Pemasangan lewat panduan native, preflight Node dan utilitas persiapan WAV Python.
- Sertakan demo baru dan pertahankan sumber contoh lama dalam kit.


## ANIMATOR 1.3.0 — 2026-12-11

- 15 gaya motion, empat tipe masuk adegan, dan layout adaptif 9:16 serta 16:9.
- Hero PNG transparan asli dapat dipakai bersama gaya motion baru.
- Tambah skor punch, pulse, soft serta aksen tempo dan pergantian adegan.
- Installer memeriksa asal registry dan integritas dependency di lockfile.
- Rilis berisi dua showcase 75 detik dan demo foto produk 15 detik.
  Render referensi versi sebelumnya tersedia di arsip rilis lamanya.


## ANIMATOR 1.2.0 — 2026-12-09

- Tambah komposisi full-bleed dengan cutout foto asli: hero, detail, dan signature.
- Doodle di depan dan di belakang foto, dengan foto bergerak sebagai satu layer.
- Demo dari botol dan profil kiriman Owner, masing-masing dua rasio.
- Cache mempertimbangkan digest PNG. Validator membatasi aset lokal proyek dan memeriksa alpha.

## ANIMATOR 1.1.0 — 2026-12-09

- Tambah komposisi portrait 9:16, pertahankan landscape 16:9, dan preset 1080.
- Tambah enam gaya motion, hero vector custom JSON, musik WAV lokal, dan jalur suara natural Muse.
- Render gambar per adegan dengan cache, pilihan 12 pose per detik, dan perakitan video tanpa encode ulang.
- Installer cek manifest sebelum mengambil dependensi.

## ANIMATOR 1.0.1 — 2026-12-08 (transparansi keamanan)

- Baru: `SECURITY.md` (permukaan eksekusi dinyatakan terbuka + cara
  verifikasi) dan `scripts/audit-kit.sh` (audit baca-saja sebelum
  eksekusi). Mesin render tidak berubah sama sekali dari 1.0.0.

## ANIMATOR 1.0.0 — 2026-12-08 (bungkus ulang dari Kreasi 1.3)

- Nama produk baru: **SAJAGAT MUSE ANIMATOR**. Mesin identik dengan
  Kreasi 1.3 (studio-plus: kartu pembuka kinetik + doodle beranimasi +
  suara human wajib), dibekukan sebagai rujukan komunitas.
- README ditulis ulang sebagai SOP agen langkah-demi-langkah;
  MUSE-MULAI dipadatkan; panduan baru docs/PROYEK.md dan
  docs/VERIFIKASI.md.
- Film referensi hasil mesin ini disertakan: contoh/langit/ (66 detik,
  720p, suara natural; SHA-256 film
  9559c35298699a1044ecd0f72382824dadfcc2559e880ff6ca7cad1ef5b691d7).
- Footer di dalam frame kini bertuliskan SAJAGAT MUSE ANIMATOR.

## 1.3.0 — 2026-12-08 (ROLLBACK kinetic atas perintah pemilik)

- **Mesin kinetic v1.2 DITARIK.** Pemilik menilai gaya teks-saja tidak
  menggugah: tidak ada animasi gambar. `--ratio portrait` ikut ditarik
  (komposisi studio memang landscape).
- Sebagai gantinya, gaya studio diperkuat: **kartu pembuka kinetik 1,6
  detik di setiap adegan** (judul raksasa menabrak masuk + semburan sinar
  aksen, palet studio) lalu potong keras ke adegan doodle beranimasi
  penuh seperti v1.1/v3 — teks yang mantap DAN gambar yang bergerak.
- Judul adegan kini masuk dengan slam skala (overshoot) per baris dan
  ukuran maksimum dinaikkan 74 → 84.
- Terverifikasi: film "Kenapa Langit Biru?" master 66 dtk 720p suara
  human, SHA-256 9559c35298699a1044ecd0f72382824dadfcc2559e880ff6ca7cad1ef5b691d7.

## 1.2.0 — (ditarik, lihat 1.3.0) gaya kinetic teks-saja + portrait.

## 1.1.0 — 2026-12-08 (revisi panduan suara + animasi, oleh Muse penerima kit)

- **Standar suara agen = `--voice human`.** Panduan (README, MUSE-MULAI,
  docs/SKILL.md, docs/AUDIO-DAN-HAK.md) sekarang mewajibkan agen Muse
  memakai TTS natural miliknya sendiri atau rekaman manusia lewat jalur
  human. eSpeak bawaan dinyatakan eksplisit sebagai demo robotik untuk
  uji jalur/pacing saja.
- `scripts/render.mjs`: default `--voice` sekarang `human` (tanpa
  `--voice-dir` render menolak dengan pesan jelas), dan `--voice id`
  memicu peringatan keras di awal render.
- Baru: `scripts/agent-voice.sh` — konversi MP3/WAV per adegan menjadi
  `01.wav..` mono 48 kHz + cek durasi terhadap slot.
- `scripts/visual.mjs` v2: tipografi kinetik (judul kata per kata dengan
  kilau warna, caption mengetik), lapisan gambar hidup per visual
  (sinar matahari berputar, riak hamburan, awan melintas, matahari
  tenggelam, bulan mengorbit Mars, partikel), zoom kamera perlahan,
  dan fade antar-adegan.
- Proyek contoh baru: `projects/langit.json` — "Kenapa Langit Biru?"
  (pengetahuan alam, 6 adegan), terverifikasi smoke/preview/master.

## 1.0.0 — rilis awal (film contoh kopi 66 detik).
