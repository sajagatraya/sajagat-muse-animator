# CONTINUITY

| Bagian | Status awal | Bukti yang harus diisi Muse |
|---|---|---|
| Kit dan sumber contoh | Tersedia | SHA-256 ZIP jika tersedia |
| Instalasi di kamar | OPEN | Tanggal, lokasi, versi runtime |
| Smoke dan master lokal | OPEN | Path MP4, poster, laporan durasi, waktu, RAM, status tinjauan |
| Karya orisinal hasil latihan | OPEN | Brief, sumber, register hak, output, revisi |

Saat resume, baca berkas ini bersama TASK dan HANDOFF. Gunakan hasil render yang sudah ada bila masih cocok. Pakai direktori versi baru untuk pekerjaan berikutnya.

Bukti perakitan tersedia di arsip rilis lama. Keluaran 66 detik ini dirender di lingkungan perakitan. Pengujian di kamar tetap OPEN.

## Run 2026-12-08 — Kenapa Langit Biru? (Babu, izin eksplisit Ren setelah risk-check)
- Proyek baru: projects/langit.json (6 adegan x 11 dtk, pengetahuan alam: hamburan Rayleigh + bonus Mars)
- Ilustrasi baru di scripts/visual.mjs: sun, spectrum, scatter, day, sunset, mars (manifest lokal jadi tidak cocok untuk visual.mjs — kustomisasi sah, lihat paket AI2AI hardening)
- smoke 5,9 dtk OK; preview 31,1 dtk OK (RSS 308 MiB); master 48,3 dtk OK (RSS 374 MiB, 66,000 dtk, 720p24, -17,05 LUFS, decode pass)
- Master: langit-master-01/film.mp4 SHA-256 5e907cbbdfba08776adf9f2bdbb404f1ec60ff214d454133885ad56dd4771583
- Revisi naskah: adegan 6 dipangkas (10,29 dtk > batas 10,2) lalu lolos 7,66 dtk
- Cek visual frame: poster + dtk 16/27/38/49/60 diperiksa Babu, semua benar. Cek dengar penuh oleh manusia: tertunda pada Ren (suara demo eSpeak robotik, sesuai keterangan kit)

## Revisi v1.1.0 — 2026-12-08 (perintah Ren)
- Panduan suara diperbaiki: agen Muse WAJIB jalur human untuk hasil akhir; eSpeak hanya uji.
- render.mjs default voice=human + peringatan eSpeak; agent-voice.sh ditambahkan dan teruji pada proyek langit (6/6 adegan OK).
- visual.mjs v2 animasi penuh; proyek langit terverifikasi master v3 (66 dtk, 720p, suara natural, SHA-256 33707e13a38d9c36dd51321fa8dcb9f84b83b01497ad0fb536ba6ca3824f477b).


## Animator 1.1

Gunakan arsip rilis 1.1 untuk hasil render perakitan. Instalasi
dan benchmark di kamar Muse berstatus OPEN sampai ada hasil lokal Muse.

## Animator 1.2

Rilis menambah mode foto asli dengan asset PNG alpha lokal dan dua layout
full bleed. Bukti contoh ada di arsip rilis 1.2. Produksi pada kamar
Muse berstatus OPEN sampai ada verifikasi langsung.


## Animator 1.3

DONE di lingkungan perakitan: dua rasio showcase, proyek foto dan contoh skor
baru. Baca arsip 1.3 untuk data keluaran dan benchmark.
OPEN di kamar Muse: pemasangan, smoke, benchmark, serta karya produksi dengan
aset dan narasi sesuai brief. Simpan hasil produksi di workspace persisten.


## Animator 1.4

DONE pada lingkungan perakitan: editorial dan ekspor Full HD, panduan
pemasangan native. Lihat `contoh/editorial/BUKTI.md`. OPEN pada kamar Muse:
preflight dan benchmark lokal. Pertahankan arsip dan folder versi lama.
