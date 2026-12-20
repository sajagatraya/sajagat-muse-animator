# Ekspor dan revisi cepat

| Preset | Landscape | Portrait | FPS keluaran |
|---|---|---|---|
| smoke | 640 × 360 | 360 × 640 | 15, satu adegan |
| preview | 640 × 360 | 360 × 640 | 24 |
| master | 1280 × 720 | 720 × 1280 | 24 |
| full | 1920 × 1080 | 1080 × 1920 | 24 |

Komposisi portrait menempatkan objek di tengah, judul di atas, dan keterangan di bawah. Sediakan area untuk antarmuka layanan. Tinjau pada perangkat tujuan sebelum rilis. Master 720 untuk revisi cepat. Pakai full setelah durasi dan tampilan disetujui.

```bash
node scripts/render.mjs --project projects/showreel.json --ratio portrait \
  --preset preview --motion-fps 12 --voice none --out reel-p-preview
node scripts/render.mjs --project projects/showreel.json --ratio landscape \
  --preset master --voice natural --voice-dir suara-muse --out reel-l-master
node scripts/render.mjs --project projects/showreel.json --ratio portrait \
  --preset master --voice natural --voice-dir suara-muse --out reel-p-master
```

Susun file `01.wav` sampai `06.wav` dari suara natural Muse. Kedua rasio memakai folder suara yang sama. Jalur `--voice human` tetap ada untuk rekaman manusia. `--voice id` adalah uji teknis suara eSpeak. `--voice none` untuk klip video atau animasi tanpa dialog. Pakai `--music path/lagu.wav` untuk musik milik pengguna. Musik WAV yang lebih pendek akan dipanjangkan dengan ruang hening dan yang lebih panjang dipotong pada durasi film. Cocokkan `bpm`, titik awal musik, dan durasi adegan jika gambar harus menyentuh ketukan yang sama.

Mode `--motion-fps 12` menggambar 12 pose unik per detik dan membentuk keluaran 24 fps dengan mengulang frame. Cocok untuk animatik dan gaya kartun stepped. Gunakan 24 pose per detik jika gerak produk atau kamera perlu lebih halus. Preset smoke punya timing tetap 15 fps.

Render menyimpan segmen gambar per adegan di `.cache/scenes-v2`. Jika revisi hanya suara, klip gambar dapat dipakai ulang. Jika satu adegan berubah, adegan lain dapat dipakai ulang selama format, judul, jumlah scene, font, dan mesin sama. Ekspor merakit segmen yang kompatibel tanpa encode ulang gambar, lalu mencampur audio. `--no-cache` merender ulang tanpa memakai atau mengisi cache. Pakai satu render aktif di kamar. Pantau ukuran cache, hapus segmen lama hanya ketika tidak dibutuhkan lagi. Catat `scenesReused`, `scenesRendered`, jumlah pose, dan detik total dari `verification.json`. Waktu tes di lingkungan perakitan dan di kamar Muse dapat berbeda.

## Gaya dan kapan dipakai

| Brief | Mulai dengan | Arah kreatif |
|---|---|---|
| Kartun | `cartoon` | Pose antisipasi → lompatan → respons; baca siluet mata dan tangan. |
| Produk afiliasi | `affiliate` | Tampilkan satu manfaat lewat aksi, bahan produk resmi, dan CTA yang sesuai brief. |
| Iklan | `ad` | Hero product, gerak halus, satu pesan, dan kartu penutup singkat. |
| Video clip | `music` | Atur BPM, tandai bagian lagu, pilih bentuk yang berubah dekat ketukan. |
| Edukasi vektor | `education` dan sketsa lama | Bergerak dari sebab ke akibat. Beri diagram waktu agar dibaca. |
| Cerita vektor | `story` | Bedakan blocking dan arah gerak antar shot, beri karakter tujuan. |

Showreel mendemokan keenam gaya dalam gaya visual yang konsisten. Gunakan potongan kamera, palet, atau objek baru sesuai cerita. Tiap scene bisa punya `art` berisi layer path yang mengganti gambar bawaan. Lihat `projects/produk-custom.json`. Susun path di viewBox 640×640. Set `fill`, `stroke`, `strokeWidth`, `from` dan `to` dengan format `[x, y, skala, opasitas]`, lalu `start` dan `length` dalam detik. Path menerima perintah geometri SVG dan warna literal. Untuk rig dengan banyak sendi atau sudut kamera 3D, gunakan renderer spesialis hanya untuk shot yang memerlukannya dan masukkan hasilnya pada tahap editing.
