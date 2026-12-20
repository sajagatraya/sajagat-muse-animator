# Gaya motion dan tata suara

Mulai dengan satu gaya visual utama. Tambahkan gaya kedua di momen cerita berubah, misalnya kolase untuk fakta, lalu garis hidup untuk menjelaskan proses. Uji bahwa adegan masih menyampaikan pesan jika semua teks presentasional disembunyikan.

| ID JSON | Treatment | Pemakaian |
|---|---|---|
| `vector` | Bentuk flat mekar dan berlapis | Identitas merek, hero produk |
| `line` | Goresan hidup dan jalur terbuka | Proses, doodle, penjelas |
| `isometric` | Balok dan bayangan 2.5D | Infrastruktur, urutan, struktur |
| `material` | Bola bergradasi dan ilusi cahaya | Produk, material, visual klip |
| `cel` | Karakter bergaris dengan pose dan ekspresi | Kartun, reaksi, narasi |
| `collage` | Potongan kertas dan lapisan cetak | Cerita, iklan, editorial |
| `liquid` | Gelombang warna dan percikan | Minuman, perubahan suasana |
| `morph` | Siluet berubah dari bentuk ke bentuk | Transformasi, perubahan topik |
| `bauhaus` | Geometri tegas dan gerak ritmis | Poster bergerak, gaya iklan |
| `synthwave` | Grid perspektif dan matahari neon | Video klip, suasana retro |
| `aurora` | Lapisan kaca dan warna transparan | Detail, kecantikan, cahaya |
| `captions` | Pukulan tipografi berlapis | Kutipan, penekanan kata |
| `sticker` | Stiker pantul dan objek kecil | Edukasi, CTA, reaksi |
| `hud` | Radar, ring dan pembacaan data | Teknologi, analisis, pengenalan |
| `pixel` | Piksel animasi seperti sprite | Retro, permainan, cerita |

Per adegan, set `"visual": "style"` dan `"style"` ke ID tabel. Set `"transition"` ke `cut`, `wipe`, `iris`, atau `slides`. Opsi tambahan `veil` membuka shot dari warna latar. Transisi grafis berlangsung pada awal adegan. Opsi `"photo": "produk.png"` memuat PNG RGBA lokal dari `media/`, menempatkan gerak grafis di belakang dan mempertahankan foto sebagai subjek. Gunakan mode `photo` dari proyek lama untuk framing hero, detail, atau signature. Gunakan properti `art` yang dicontohkan di `projects/produk-custom.json` untuk menggambar aset kustom berbasis bentuk dan path.

## Musik, narasi, dan efek

- `audioStyle` ditetapkan di tingkat proyek. `punch` memberi drum, bass, dan aksen tegas. `pulse` cocok untuk produk dan edukasi aktif. `soft` memberi ruang untuk suara. `calm` mempertahankan skor versi lama.
- Atur `bpm` sesuai karakter. Untuk potongan yang jatuh di downbeat, cocokkan panjang adegan dengan kelipatan bar. Contoh 5 detik pada 96 BPM menghasilkan dua bar 4/4. Showcase 120 BPM memakai lima detik per adegan dan jatuh pada ketukan, dengan penekanan ritmis yang bergeser antarscene.
- Saat memasukkan WAV eksternal, tentukan BPM dengan mendengar atau ukur sendiri, lalu pilih bagian WAV yang mulai pada ketukan rujukan. Penentuan beat dari WAV berjalan manual. `--music` menggantikan skor prosedural, termasuk SFX bawaannya. Jika menginginkan SFX bersama lagu sendiri, siapkan satu WAV berisi keduanya.
- Tahan komposisi sesaat sebelum bunyi penting, beri aksen singkat saat kontak, dan sisakan ruang hening sesudah payoff. Pakai jalur `--voice natural` untuk narasi dan dengarkan hasil akhir pada volume percakapan. eSpeak tersedia sebagai uji jalur suara.

## Referensi yang dipakai

- [15 Motion Design Styles](https://github.com/Vincentwei1021/mg-styles-15) menjadi referensi rentang gaya. Efek 3D dalam kit dibangun sebagai ilusi kedalaman 2D.
- Lampiran Motion Design Skill dari LottieFiles, Claude Remotion Skill, dan Cinetic memberi rujukan untuk niat gerak, staging, stagger, dan siklus render–tinjau–revisi.
- AniDoodle memberi rujukan untuk urutan goresan dan tata suara yang mengikuti aksi. Manim Skills memberi rujukan untuk mengungkap konsep pendidikan secara bertahap. Librosa dan WhisperX berguna sebagai rujukan untuk analisis musik dan transkripsi bila dibutuhkan kemudian.
- Kit menggunakan implementasi SVG, skor, dan proyek contoh milik SAJAGAT. Arsip referensi disimpan terpisah dari kit, dan installer cukup memasang dependensi di lockfile.

## Cek komposisi

Tinjau 9:16 dan 16:9 secara terpisah. Periksa tepi layar, ruang untuk antarmuka Shorts, ketajaman foto, urutan baca, dan keterbacaan tanpa suara. Periksa label atau wajah sepanjang animasi, termasuk saat efek masuk. Gunakan frame diam, putar hasil dengan suara, lalu catat keputusan revisi.

## Editorial 1.4

Tiga gaya baru, `gilded`, `porcelain`, dan `prism`, serta framing alternatif dijelaskan di [EDITORIAL.md](EDITORIAL.md).
