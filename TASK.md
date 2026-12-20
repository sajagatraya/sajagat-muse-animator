# TASK

## SA-01 — Studio animasi lokal Muse (SAJAGAT MUSE ANIMATOR 1.0.0)

**Target:** Satu film animasi 2D minimal 60 detik: kartu pembuka kinetik
tiap adegan, doodle beranimasi, tipografi slam, narasi natural jalur
human, musik/efek prosedural, subtitle. Biaya tambahan US$0.

- [ ] Instal dependensi di folder persisten Muse (lihat `PASANG.md`).
- [ ] Render dan tinjau smoke 11 detik.
- [ ] Buat narasi natural (TTS agen / rekaman berizin), konversi dengan
      `scripts/agent-voice.py`, semua adegan lolos cek durasi.
- [ ] Render master, verifikasi frame sesuai docs/VERIFIKASI.md.
- [ ] Serahkan film, poster, SRT, sumber, hash, dan ringkasan bukti.

**Status:** SIAP — mesin dibekukan dari produksi terverifikasi
2026-12-08 (proyek sumber `projects/langit.json`).

## SK-02 — Ekspor dua rasio dan motion 2D

- [x] Siapkan dan uji portrait serta landscape untuk film motion 60 detik di lingkungan perakitan.
- [x] Siapkan enam jenis adegan, objek vektor kustom, dan cache per adegan.
- [x] Verifikasi ingest WAV natural dan contoh tanpa narasi sesuai tujuan.
- [ ] Ukur waktu dan memori secara langsung di kamar Muse.
- [ ] Produksi brief Owner dengan audio natural Muse dan tinjauan kedua rasio.

## SK-03 — Foto asli sebagai subjek layar penuh

- [x] Gunakan foto botol dan orang dari Owner dengan path matte transparan.
- [x] Render gerak subjek, doodle di sekelilingnya, 9:16 dan 16:9.
- [x] Simpan proyek, foto sumber, matte, cutout, dan bukti render.
- [ ] Ukur performa di kamar Muse dan tinjau hasil dengan Owner.


## SK-04 — Motion dan suara 1.3

**Target:** 15 gaya, dua rasio, contoh foto asli, installer aman, ZIP di bawah 20 MB.

- [x] Render dan periksa showcase portrait dan landscape berdurasi 75 detik.
- [x] Render contoh 15 detik dengan foto botol asli dan tiga gaya.
- [ ] Instal dan ukur render langsung di kamar Muse.
- [ ] Selesaikan proyek produksi pertama di kamar dengan narasi natural bila brief memerlukannya.

Bukti pengujian 1.3 tersedia pada arsip rilis 1.3.


## SK-05 — Editorial dan Full HD

- [x] Tambah tiga gaya, tipografi serif, dan transisi veil.
- [x] Pisahkan pemasangan native dari renderer dan hilangkan file installer shell.
- [x] Sertakan demo Full HD dan proyek latihan 60 detik.
- [ ] Uji instalasi dan waktu render pada kamar Muse. Bukti uji perakitan ada di `contoh/editorial/BUKTI.md`.
