# Narasi, efek suara, dan hak penggunaan

## Rekaman manusia

Rekam dengan HP atau mikrofon di ruangan yang tenang. Rekam 2–3 versi untuk kalimat penting. Potong jeda yang terlalu panjang dan sisakan napas yang terdengar wajar. Simpan WAV per adegan, samakan transkrip dan rekaman, serta catat pembicara dan persetujuan penggunaan. Sesudah mixing, putar di speaker kecil untuk memastikan narasi tetap jelas.

Siapkan WAV per adegan dengan `python3 scripts/agent-voice.py PROYEK.json FOLDER_TAKE FOLDER_WAV`.

## Pilihan sintetis

Sejak v1.1, **standar hasil akhir adalah jalur `--voice human`** (TTS natural agen atau rekaman manusia). Default lama memakai [port eSpeak NG WASM](https://github.com/ianmarmour/espeak-ng.js) dari npm untuk demonstrasi lokal bahasa Indonesia. Cocok untuk cek pacing dan sinkronisasi awal. Untuk produksi yang butuh bunyi lebih natural, audisi sedikitnya dua sampel dengan kalimat, angka, dan nama dari proyek.

Piper berjalan di CPU. Gunakan hanya setelah memilih versi engine dan versi model yang jelas, membaca kartu model, dan mencatat hak pemakaian sesuai distribusi. Model dan konfigurasi harus berpasangan, misalnya `suara.onnx` dengan `suara.onnx.json` di direktori yang sama. Model dan paket opsional diunduh terpisah dari sumber resmi.

```bash
python3 -m venv .venv-piper
.venv-piper/bin/python -m pip install 'piper-tts==VERSI_YANG_DIPILIH'
node scripts/render.mjs --preset smoke --voice piper \
  --piper-bin .venv-piper/bin/piper --piper-model voices/suara.onnx --out uji-piper-01
```

Ganti `VERSI_YANG_DIPILIH` dengan rilis yang diperiksa pada [PyPI Piper](https://pypi.org/project/piper-tts/). Gunakan [panduan CLI resmi](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md) untuk mencocokkan flag versi. [Piper membedakan lisensi engine dan model](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md). Kartu model [Indonesian news_tts](https://huggingface.co/rhasspy/piper-voices/blob/main/id/id_ID/news_tts/medium/MODEL_CARD) merujuk lisensi ke sumber data. [ArboTTS](https://github.com/ARBO-TEAM/arboTTS) dapat diaudisi terpisah. Ekspor WAV dari engine tersebut dan gunakan jalur `--voice wav --voice-dir /lokasi/rekaman` untuk WAV sintetis dan catat modelnya pada register proyek. Pakai `--voice human` untuk rekaman manusia.

## Sound design dan integritas aset

Untuk versi pertama, generator lokal dalam kit menghasilkan musik sederhana dan efek klik, pop, dan chime. FFmpeg mencampur ketiganya, mengatur ducking, serta mengukur level hasil. Sebagai target internal draft, dengarkan di kisaran −18 sampai −14 LUFS terintegrasi dengan true peak ≤ −1 dBTP. Cocokkan dengan kebutuhan saluran publikasi. Prioritaskan kejelasan narasi. Aset tambahan dapat berasal dari [Kenney Interface Sounds CC0](https://kenney.nl/assets/interface-sounds) atau [Freesound](https://freesound.org/help/faq/) dengan lisensi yang cocok per file.

Untuk publikasi Indonesia, rujuk [UU 28/2014 Hak Cipta](https://jdih.kemenkeu.go.id/dok/uu-28-tahun-2014) dan [UU 27/2022 Pelindungan Data Pribadi](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022). Periksa juga aturan platform. Untuk proyek komersial, hindari aset berlabel NonCommercial kecuali ada izin terpisah yang mencakup penggunaan itu. Kreditkan aset CC BY sesuai lisensinya. Simpan salinan bukti hak bersama proyek. Jangan mengunggah sampel privat untuk audisi layanan tanpa izin.

| Aset | Asal dan bukti | Lisensi atau izin | Kredit/status |
|---|---|---|---|
| Doodle, naskah, musik, dan efek demo | `scripts/visual.mjs`, `scripts/score.py`, `projects/kopi.json` | Dibuat untuk kit dan dapat dipakai serta diadaptasi untuk proyek Owner | Orisinal |
| Font DejaVu Sans dan Serif | Tiga TTF di `assets/` | Lihat `DEJAVU-LICENSE.txt` | Pertahankan dokumen lisensi bila font disertakan |
| Narasi demo | eSpeak NG WASM, dependensi di lockfile | Lisensi engine mengikuti paket upstream | Sintetis |
| Aset proyek baru | Isi URL sumber/aset dan tanggal atau dokumen persetujuan | Isi jenis lisensi, cakupan distribusi, dan batas | Isi atribusi sebelum rilis |
