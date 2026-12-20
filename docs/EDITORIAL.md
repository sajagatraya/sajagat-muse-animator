# Produksi editorial Full HD

## Pilih suasana dan arahkan adegan

| Gaya | Gerak dan warna | Pakai untuk |
|---|---|---|
| `gilded` | Pita berlipat, pantulan emas, dasar gelap | Iklan produk, penghargaan, pembukaan |
| `porcelain` | Mutiara dan orbit, cahaya hangat, warna lembut | Kecantikan, makanan, penjelasan |
| `prism` | Bidang kaca berlapis, cahaya biru, garis tipis | Teknologi, musik, pengenalan merek |

Pilih gaya utama dan paling banyak satu aksen untuk satu bagian cerita.
Rancang pembuka, detail, dan penutup dengan fokus gambar yang jelas. Gunakan
`"visual": "style"`, isi `style`, dua baris `title`, `tag`, `caption` dan
`accent` dalam kode warna heksadesimal. `transition: "veil"` membuka adegan
perlahan dari warna latarnya. `transition: "cut"` cocok untuk perubahan tegas.
Untuk landscape, `"composition": "reverse"` memindahkan visual ke kiri
dan teks ke kanan. Portrait memakai susunan atas, tengah, bawah.

Untuk foto produk atau orang, siapkan PNG RGBA dan simpan di direktori
`media/` di samping JSON. Isi `photo` dengan nama PNG. Jika mengganti
subjek, periksa tepi rambut, pantulan kemasan, dan akses aset. Efek visual
ada di sekitar subjek. Pertahankan label atau wajah agar mudah dikenali.
Lihat `FOTO-DAN-CUTOUT.md`.

## Rakit dan uji

1. Buat animatik cepat di `preview` dengan 12 pose per detik. Susun judul
   pendek dan beri satu aksen suara per perubahan penting. Jika narasi
   diperlukan, hitung tiap take agar muat dalam slot dikurangi 0,8 detik.
2. Periksa komposisi secara terpisah di 9:16 dan 16:9. Sisakan ruang
   dekat konten antarmuka kanal tujuan. Putar preview pada layar ponsel.
   Koreksi kontras, tipografi, cropping subjek, dan pacing sebelum master.
3. Pakai `--preset full --motion-fps 24` untuk gerak halus dan detail
   Full HD. Gunakan `--motion-fps 12` untuk gerak yang sengaja dibuat
   bertahap. Master akan tetap berupa video 24 fps. Render satu per satu
   di kamar yang berbagi CPU. Cache per adegan mempercepat iterasi dengan
   preset, rasio dan proyek yang sama.
4. Putar MP4 dari awal sampai akhir. Periksa transisi, musik, dan setiap
   frame yang memuat teks penting. Cek `verification.json`, resolusi,
   frame count dan decode. Simpan poster, proyek, audio dan SRT bila ada.

Untuk film 60 detik, pakai `projects/editorial-60-detik.json` sebagai
latihan. Ganti naskah dan pertahankan alur hook, detail, perubahan, payoff.
