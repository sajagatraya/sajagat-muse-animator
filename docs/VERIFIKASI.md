# Verifikasi hasil — jangan serahkan yang belum kamu lihat

Putar video bila fasilitas playback tersedia. Periksa juga bukti teknis:

1. `verification.json` di folder hasil: `decode` harus `pass`, durasi
   tepat `slots x jumlah adegan`, `audioMeasurement.input_i` terisi
   (bukan senyap), `timings` tiap adegan ≤ slot − 0,8 detik.
2. Ekstrak frame dan LIHAT satu per satu (ffmpeg):
   - detik 0,8 — kartu pembuka adegan 1: judul raksasa terbaca, sinar
     aksen tampak, tidak ada teks terpotong.
   - detik 2,4 dan 6 — adegan doodle: goresan tergambar, judul menyala,
     gambar tidak keluar panel.
   - detik tengah tiap adegan berikutnya (slot x n + 5,5) dan satu kartu
     pembuka lain (slot x n + 0,8).
3. Catat kualitas dengar, intonasi, dan kelancaran gerak bila sudah diperiksa. Tandai observasi yang masih menunggu tinjauan. Untuk animasi baru, tinjau framing kedua rasio serta pose sebelum, saat, dan sesudah aksi.
4. Serahkan: film.mp4, poster.png, captions.srt, SHA-256, MD5, ukuran,
   durasi, sumber suara, dan preset yang dipakai.
