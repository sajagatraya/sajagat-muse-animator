# Pasang di kamar Muse

1. Ekstrak ZIP ke folder versi baru di `~/workspace` dengan kemampuan native
   pengelola file. Pertahankan folder rilis lama sebagai cadangan. Buka
   terminal native yang sudah diizinkan pada direktori hasil ekstrak.
2. Periksa isi dan runtime. Spesifikasi kamar mencatat Node, Python, dan
   FFmpeg sudah tersedia. Cek keadaan aktual sebelum meminta unduhan.

```
sha256sum -c MANIFEST.sha256
node --version
npm --version
python3 --version
ffmpeg -version
node scripts/preflight.mjs
```

Perlu Node.js 22+, npm, Python 3, FFmpeg dan ffprobe. Preflight memeriksa
encoder H.264/AAC, filter, serta sumber dan integritas di lockfile.
Manifest mengecek isi internal ZIP. Saat menerima hash ZIP dari Owner,
cocokkan dengan hasil SHA-256 ZIP asli sebelum ekstrak.

## Unduh hanya yang kurang

| Kebutuhan | Tindakan lewat kemampuan native | Rujukan |
|---|---|---|
| Dependency Node belum ada | Minta izin akses registry resmi untuk paket yang terkunci. Jalankan perintah npm di bawah setelah diizinkan. | [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) |
| Node/npm belum ada | Minta runtime Node LTS 22 atau lebih baru. Pakai rilis Linux sesuai arsitektur dengan checksum resmi. Ekstrak di folder alat pengguna dan tambahkan folder `bin` lewat pengaturan lingkungan native bila perlu. | [Node.js resmi](https://nodejs.org/en/download) |
| FFmpeg/ffprobe atau encoder kurang | Minta build Linux yang menyediakan keduanya beserta `libx264` dan AAC. Pakai penyedia build yang ditautkan FFmpeg, periksa checksum atau tanda tangan rilis, dan gunakan folder alat pengguna. | [Unduhan FFmpeg](https://ffmpeg.org/download.html) |
| Python 3 belum ada | Minta pengelola runtime native kamar menyediakan Python 3 dari repositori Ubuntu. | [Paket Ubuntu](https://packages.ubuntu.com/noble/python3) |

Contoh permintaan Muse: “Boleh saya mengambil dependensi yang terkunci dari
registry.npmjs.org dan memasangnya di folder Animator milik saya? Paketnya
resvg 2.6.2, binary resvg yang cocok dengan kamar, dan eSpeak NG WASM 1.0.2
untuk uji narasi. Pemasangan akan melewati skrip lifecycle.”

```
npm ci --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org/ --cache .cache/npm --fetch-retries=1 --fetch-timeout=30000
node scripts/preflight.mjs --ready
```

Jika kebijakan kamar hanya mengizinkan pengunduh native, minta persetujuan
untuk tiga tarball pada `package-lock.json`. Pada Ubuntu x86_64 glibc, gunakan
entri `@resvg/resvg-js`, `@resvg/resvg-js-linux-x64-gnu`, dan `espeak-ng`
di bawah `node_modules/`. Cocokkan SHA-512 setiap file dengan nilai
`integrity` di lockfile. Tinjau daftar arsip, lalu dengan pengelola arsip
salin isi folder `package/` ke direktori `node_modules/` yang persis
tertera pada entri masing-masing. Untuk membaca hash dalam format SRI yang
sama dengan lockfile, ganti `NAMAFILE.tgz` dengan nama unduhan:

```
node -e "const fs=require('node:fs'); const c=require('node:crypto'); console.log('sha512-'+c.createHash('sha512').update(fs.readFileSync(process.argv[1])).digest('base64'))" NAMAFILE.tgz
```

Cek dengan preflight `--ready`. Pilih entri
platform yang benar jika kamar memakai arsitektur lain.

## Uji pertama

```
node scripts/render.mjs --project projects/editorial-reel.json --preset smoke --ratio portrait --voice none --out uji-5s
```

Buka `uji-5s/film.mp4` dan `verification.json`. Lanjutkan ke panduan produksi.
Setelah dependensi siap, render memakai file lokal. Tidak ada installer
shell di ZIP. Gunakan perintah satu per satu melalui kemampuan native Muse.
