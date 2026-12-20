# SAJAGAT MUSE ANIMATOR v1.4.0

**⬇️ [Download di sini](https://github.com/pribadimartabat2/sajagat-muse-animator/archive/refs/heads/main.zip)**

Unduh file ZIP dari tautan di atas, lalu berikan/unggah file ZIP itu ke Muse dan minta Muse memasang serta memakainya mengikuti bagian **Cara Menggunakan dengan Muse** di README ini.

**Nama resmi:** SAJAGAT MUSE ANIMATOR v1.4.0

**Jenis:** KIT — kit lengkap pembuatan animasi/video motion untuk Muse (panduan + skrip render + font + contoh jadi).

**Fungsi:** Studio produksi motion mandiri untuk Muse. Kit ini dipakai Muse untuk membuat video animasi/motion — termasuk gaya editorial, video produk, dan template film satu menit — lalu mengekspornya sebagai MP4 Full HD (1080×1920 portrait atau 1920×1080 landscape, 24 fps, H.264). Proyek didefinisikan sebagai file JSON, dirender dengan skrip Node.js di kit ini, dan setiap hasil menyertakan MP4, poster, sumber, dan laporan verifikasi. Contoh jadi tersedia di folder `contoh/`.

## Isi Paket

| Isi | Untuk apa |
|---|---|
| `README.md` | Penjelasan utama paket (isi asli ada di bawah bagian ini) |
| `MUSE-MULAI.md` | Instruksi penyerahan untuk Muse — file pertama yang dibuka Muse |
| `PASANG.md` | Cara memasang: ekstrak, cek runtime (Node.js 22+, Python 3, FFmpeg), verifikasi manifest |
| `KONSTITUSI-KREATIF.md` | Aturan kreatif yang mengikat produksi |
| `docs/` | Panduan produksi: `SKILL.md`, gaya motion, editorial, storyboard, format & performa, foto & cutout, audio & hak, verifikasi |
| `scripts/` | Mesin render: `render.mjs` (render utama), `editorial.mjs`, `motion.mjs`, `cutout.mjs`, `voice.mjs`, `preflight.mjs`, dan lainnya |
| `projects/` | Contoh proyek siap salin (file JSON): editorial, produk, kopi, langit, showreel, dan lain-lain |
| `contoh/` | Contoh hasil jadi (MP4 + poster) beserta bukti ekspornya di `BUKTI.md` |
| `assets/` | Font DejaVu (ttf) + lisensinya |
| `MANIFEST.sha256` | Daftar hash untuk memeriksa keutuhan isi paket |
| `package.json` / `package-lock.json` | Definisi dan kunci dependensi Node.js |
| `TASK.md`, `HANDOFF.md`, `CONTINUITY.md`, `SECURITY.md` | Catatan tugas, serah-terima, kesinambungan, dan keamanan paket |

## Cara Menggunakan dengan Muse

1. Unduh ZIP paket ini (tombol download di atas), lalu berikan/unggah file ZIP itu ke Muse.
2. Minta Muse memasangnya mengikuti `PASANG.md`: ekstrak ke folder versi baru di workspace persisten, periksa keutuhan isi dengan `sha256sum -c MANIFEST.sha256`, dan cek runtime (Node.js 22+, npm, Python 3, FFmpeg/ffprobe) — unduh hanya yang kurang, dari sumber resmi.
3. Minta Muse membuka `MUSE-MULAI.md` dan `README.md` lebih dulu. Itulah ritual masuk paket ini: Muse membaca konstitusi kreatif dan panduan produksinya sebelum mulai bekerja.
4. Sampaikan brief Anda: topik/produk, durasi, penonton, dan rasio (portrait 9:16 atau landscape 16:9). Muse akan menyusun storyboard, memilih gaya, membuat pratinjau, lalu merender master Full HD setelah pilihan kreatif dikunci.

Contoh permintaan yang bisa Anda ketik ke Muse:

- *"Pakai SAJAGAT MUSE ANIMATOR ini. Pasang dulu sesuai PASANG.md, lalu buatkan video editorial 60 detik portrait tentang [topik saya]. Tunjukkan storyboard-nya dulu sebelum render final."*
- *"Pakai kit Animator ini untuk membuat video produk dari foto produk saya: buat pratinjau dulu, setelah saya setujui baru render Full HD landscape."*

---

# SAJAGAT MUSE ANIMATOR v1.4.0

Studio produksi motion mandiri untuk Muse. Rilis ini menambahkan tiga gaya
editorial, cahaya dan kedalaman, tipografi serif, serta ekspor Full HD 24 fps
dengan H.264 CRF 16 dan Rec.709. Gaya dan sumber contoh versi sebelumnya tetap
tersedia. Gunakan WAV suara natural Muse untuk karya bernarasi.

1. Buka [MUSE-MULAI.md](MUSE-MULAI.md) dan [PASANG.md](PASANG.md) untuk panduan
   pemakaian dan unduhan native. Pakai runtimes yang sudah tersedia.
2. Putar ketiga demo di `contoh/editorial/`. Sumber ada di
   `projects/editorial-reel.json` dan `projects/editorial-produk.json`.
3. Salin proyek yang paling mendekati brief dan pakai
   [panduan produksi editorial](docs/EDITORIAL.md). Untuk template film satu menit,
   mulai dari `projects/editorial-60-detik.json`.

```
node scripts/render.mjs --project projects/editorial-reel.json --preset preview --ratio portrait --motion-fps 12 --voice none --out pratinjau
node scripts/render.mjs --project projects/editorial-reel.json --preset full --ratio portrait --motion-fps 24 --voice none --out final-9x16
node scripts/render.mjs --project projects/editorial-reel.json --preset full --ratio landscape --motion-fps 24 --voice none --out final-16x9
```

`full` meraster SVG langsung pada 1080×1920 atau 1920×1080. PNG asli yang
beresolusi cukup akan tampak lebih tajam. Setiap hasil menyertakan MP4, poster,
sumber dan laporan verifikasi. Render contoh tanpa dialog memakai musik
prosedural. Pilih lagu lokal dengan `--music file.wav`, atau siapkan
rekaman melalui `python3 scripts/agent-voice.py PROYEK.json TAKE SUARA` lalu
pakai `--voice natural --voice-dir SUARA`.

Bukti ekspor dan pengujian ada di `contoh/editorial/BUKTI.md`.
