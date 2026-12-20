# Produksi memakai foto asli

Kalau brief menyertakan foto produk atau orang, jadikan foto itu pusat adegan. Pertahankan wajah, kemasan, tulisan pada label, warna, dan ciri khasnya. Doodle, latar, cahaya, dan tipografi mendukung foto. Untuk iklan produk, perlihatkan bentuk kemasan dan sisakan jeda agar label terbaca. Untuk profil, jaga wajah dan logo pakaian tetap terlihat. Potong latar saja.

## Siapkan aset

1. Simpan sumber utuh. Pisahkan foto dengan alat pemotong latar yang dapat mengekspor transparansi. Untuk foto yang harus menjaga RGB asli secara ketat, buat matte kontur dan terapkan pada sumber. Dua proyek contoh menggunakan cara matte ini. Periksa tepi rambut atau produk di atas latar terang dan gelap sebelum render.
2. Taruh PNG RGBA dengan ruang transparan nyata di folder `media/` di samping JSON proyek. Nama seperti `produk-asli.png`. Sebaiknya panjang maksimum 1080 px untuk preview dan hingga 1600 px untuk master. Batas renderer 1600 px per sisi dan 8 MB per PNG.
3. Pakai `visual: "photo"`, `photo` berisi nama PNG, `photoStyle: "product"` atau `"portrait"`, dan `photoShot: "hero"`, `"detail"`, atau `"signature"`. Foto digerakkan dengan translasi, perubahan skala, dan putaran kecil. Untuk pose tubuh yang benar-benar berbeda, gunakan beberapa foto sumber yang cocok dengan arah gerak.
4. Pilih format sejak awal. Portrait menempatkan judul di atas dan objek utama di tengah. Landscape dapat menempatkan judul dan subjek berdampingan. Semua shot foto memakai latar hingga tepi kanvas. Tinjau posisi subjek di awal, tengah, dan akhir. Jauhkan keterangan dari antarmuka pemutar tujuan.

Contoh memakai dua brief independen, satu untuk botol teh dan satu untuk profil. Pertahankan pemisahan jika brief pengguna tidak membuat keduanya satu cerita.

## Contoh perintah

```bash
# Siapkan runtime lewat PASANG.md.
node scripts/render.mjs --project projects/teh-pucuk.json --ratio portrait \
  --preset preview --motion-fps 12 --voice none --out teh-preview
node scripts/render.mjs --project projects/profil-sajagat.json --ratio landscape \
  --preset master --voice natural --voice-dir suara-profil --out profil-master
```

Gunakan `--voice natural` dengan WAV Muse untuk proyek bernarasi. Demo pendek hanya memakai musik dan efek. Atur storyboard menjadi 60 detik dengan beberapa shot atau slot lebih panjang untuk pekerjaan satu menit. Ukur render di kamar. Pilih 12 pose per detik untuk preview dan 24 pose per detik untuk master bila gerak harus halus.

Untuk mereproduksi matte contoh dari sumber lokal, gunakan:

```bash
node scripts/cutout.mjs projects/media/teh-pucuk-source.webp \
  projects/media/teh-pucuk.matte.json hasil-botol.png
```

Matte terdiri dari `crop: [x, y, lebar, tinggi]` dan `path` kontur dalam koordinat gambar sumber. Alat mempertahankan piksel gambar di dalam path dengan resampling saat ukuran diturunkan. Pakai nama keluaran baru. Jika PNG diganti, digest sumber berubah dan cache adegan terkait diperbarui.

## Penilaian akhir

- Label dan wajah dikenali pada layar ponsel. Periksa beberapa frame pada saat gerakan tercepat.
- PNG benar-benar transparan pada tepi, dan masih ada bayangan atau doodle yang memberi konteks.
- Pastikan teks dan doodle tidak menutupi wajah atau label. Pakai sedikit kata, berikan ruang baca.
- Gunakan foto yang diserahkan untuk proyek. Catat sumber foto dan tujuan pemakaian. Contoh paket dibuat dari lampiran Owner.
