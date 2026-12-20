# Bukti uji Animator 1.4.0

Diuji pada 16 Desember 2026 dengan Node 24.24.0 dan FFmpeg 7.1.6
di lingkungan perakitan. Waktu tercatat termasuk encoding dan pemeriksaan
MP4, dengan beberapa proses pengujian berjalan bersamaan.

| Keluaran | Resolusi | Durasi | Waktu proses | Peak RSS Node |
|---|---:|---:|---:|---:|
| editorial-portrait-fullhd | 1080×1920 | 15 detik | 36.5 detik | 227 MiB |
| editorial-landscape-fullhd | 1920×1080 | 15 detik | 34.8 detik | 247 MiB |
| produk-portrait-fullhd | 1080×1920 | 10 detik | 29.3 detik | 184 MiB |
| latihan-satu-menit | 1920×1080 | 60 detik | 142.4 detik | 265 MiB |

Semua hasil memakai H.264, 24 pose dan 24 frame per detik, matriks Rec.709,
audio AAC, dan lulus decode hingga akhir. Tiga MP4 pendek disertakan.
Latihan satu menit disertakan dalam bentuk JSON untuk menjaga ukuran kit.
Sampel frame kedua rasio dan produk ditinjau secara visual.

Jalur manual tiga tarball Linux x86_64 glibc lolos verifikasi SHA-512 dan
uji raster. Persiapan WAV dan ekspor SRT diuji dengan sinyal uji lokal,
sedangkan kualitas narasi natural bergantung pada rekaman Muse sendiri.
Proyek foto lama juga lolos uji render smoke. Instalasi dan performa
langsung di kamar Muse masih perlu diukur.
