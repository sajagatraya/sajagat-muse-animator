# Keamanan dan integritas

- Periksa `MANIFEST.sha256` sebelum menjalankan kode. Hash ZIP dari Owner
  dapat dipakai untuk memastikan arsip yang diterima sama dengan rilis.
- `scripts/preflight.mjs` memeriksa runtime dan sumber dependency terkunci.
  Pemasangan dilakukan langsung melalui kemampuan native dan izin yang berlaku,
  sesuai PASANG.md. Gunakan opsi `--ignore-scripts` saat memasang lewat npm.
- Render dan persiapan WAV memakai FFmpeg, ffprobe, dan Python lokal.
  Pemanggilan proses memakai argumen langsung. Pakai hanya biner lokal dan
  rekaman yang dipercaya. Jalur Piper opsional dapat menjalankan biner yang
  dipilih Muse. Pastikan asal binernya jika jalur itu dipakai.
- Referensi dan dialog berasal dari JSON. Foto transparan diperiksa format,
  batas ukuran, dan lokasi di direktori media proyek. Cache menyimpan segmen
  di folder kit. Pilih folder hasil baru pada revisi berikutnya.
- Catat versi alat dan asal media bersama hasil produksi. Simpan rekaman
  privat di folder kerja yang aksesnya sesuai. Gunakan salinan kerja
  terpisah untuk perubahan pada kode kit.
