# Prompt Generate Gambar: Sorai Fase 2

Dec 1, 2026 · Alan Ari

## Cara pakai

Total 6 gambar dalam 2 prompt, untuk slot baru di halaman fase 2 (Tentang dan Studi Kasus). Slot lain di fase 2 memakai ulang foto beranda.

| Prompt | Rasio di Flow | Isi | Jumlah |
| --- | --- | --- | --- |
| 1 | 16:9 | Foto tim di depan panggung, water station lomba lari | 2 |
| 2 | 3:4 | Potret tim inti, dipotong ke 4:5 | 4 |

**Langkah:**

1. Jalankan berurutan. Tidak ada prompt yang butuh gambar referensi.
2. Set rasio di Flow sesuai tabel. Rasio yang tertulis di teks prompt tidak berpengaruh.
3. Paste satu blok kode utuh per prompt.
4. Simpan hasil berurutan `01`, `02`, ... di `Company-Profile/_assets/sorai/fase2/prompt-<nomor>/`.
5. Claude yang mencocokkan nama file, crop ke ukuran akhir, dan konversi ke webp.

Kalau Flow menggabungkan foto jadi grid, atau muncul teks dan logo di kaos, layar, atau backdrop, generate ulang gambar itu saja: salin baris STYLE, RULES, dan baris `Image N` yang bermasalah ke prompt baru.

**Gaya foto Sorai**

- Dokumentasi event profesional yang terasa nyata: venue di Indonesia, cahaya kerja atau cahaya pagi, bukan foto stok yang dipose.
- Warna natural sedikit hangat dengan kontras sedang, supaya cocok dengan latar putih dan abu dingin tema Grafit.
- Orang Indonesia fiktif berpakaian polos tanpa tulisan, terlihat seperti kru yang sedang bekerja.

## Prompt 1 · Rasio 16:9 · Tim dan water station (2 gambar)

Gambar 01 dipotong atas bawah ke 16:7 untuk banner Tentang. Gambar 02 dipotong kiri kanan ke 4:3, jadi subjek harus di 75% tengah lebar.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | tentang-tim.webp | Tentang: banner foto tim | 1376 × 602 |
| 02 | sk-water.webp | Studi Kasus: galeri dokumentasi | 800 × 600 |

```text
Create 2 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

STYLE for every image: authentic professional event documentation photo, natural slightly warm colors, medium contrast, realistic Indonesian venue, shot on a full-frame camera with a 35mm lens, no posed stock-photo look.
RULES for every image: 16:9 landscape; no text, letters, numbers, logos, brand marks or watermarks anywhere, including on clothing, screens, banners and signs; fictional Indonesian adults who do not resemble any celebrity; plain clothing without prints; keep the main subject inside the central 75% of the width.

Image 1: a crew of six Indonesian event staff, men and women, two of them wearing plain hijabs, all in plain black t-shirts and dark trousers, standing together casually in front of a stage that is still being assembled in an empty hotel ballroom, aluminium truss and a dark switched-off LED wall behind them, cables and road cases on the floor, bright daytime work lighting, the group placed in the middle band of the frame with empty space above and below so the photo can be cropped to a wide banner.
Image 2: a water station on a village road during a morning fun run, two Indonesian volunteers in plain grey t-shirts handing paper cups of water to passing runners in plain sport shirts, a table with rows of cups and a stack of water gallons, green rice fields and hills softly blurred in the background, soft early morning sunlight, runners and volunteers centered in the frame.
```

## Prompt 2 · Rasio 3:4 · Potret tim inti (4 gambar)

Dibuat di 3:4 lalu dipotong ke 4:5. Keempat potret dipasang berjajar, jadi jarak kamera dan tinggi kepala dibuat seragam.

| No | File | Dipakai di | Ukuran akhir |
| --- | --- | --- | --- |
| 01 | tim-1.webp | Tentang: Project Manager | 720 × 900 |
| 02 | tim-2.webp | Tentang: Show Director | 720 × 900 |
| 03 | tim-3.webp | Tentang: Race Director | 720 × 900 |
| 04 | tim-4.webp | Tentang: Produksi & Teknis | 720 × 900 |

```text
Create 4 separate photographs, each output as its own individual image, in the order below. Never combine them into a grid, collage or split panel.

STYLE for every image: environmental portrait of an event professional at work, authentic documentary feel, natural slightly warm colors, medium contrast, shallow depth of field with the venue softly blurred, shot on a full-frame camera with an 85mm lens.
RULES for every image: 3:4 portrait; waist-up framing, the person centered with the head in the upper third and the same camera distance in every image; no text, letters, numbers, logos, brand marks or watermarks anywhere, including on clothing, badges, screens and equipment; fictional Indonesian adults who do not resemble any celebrity; plain clothing without prints; relaxed natural expression, not looking like a stock model.

Image 1: an Indonesian man in his mid-30s in a plain black long-sleeve shirt, holding a tablet and looking toward the camera with a calm smile, standing in an empty hotel ballroom with round tables set and soft warm chandelier light behind him.
Image 2: an Indonesian woman in her early 30s wearing a plain dark grey hijab and a plain black shirt, a simple intercom headset around her neck, standing backstage beside black stage curtains, cool blue stage light spilling from the side.
Image 3: an Indonesian man in his early 40s in a plain navy polo shirt and a plain cap, holding a handheld radio, standing at the roadside of a city street during a morning running race, blurred runners and orange traffic cones behind him, soft morning sunlight.
Image 4: an Indonesian man in his late 20s in a plain black t-shirt, one hand resting on a sound mixing console at the front-of-house desk of an indoor concert, blurred stage lights and audience silhouettes in the background, dim moody light on his face from the console.
```

## Tidak perlu di-generate

- **Race Management:** foto hero dan studi kasus memakai `race.webp` dan `case-3.webp` dari beranda.
- **Portofolio:** 12 kartu memakai `case-1` sampai `case-6` ditambah 6 foto galeri (`gal-01`, `gal-03`, `gal-05`, `gal-10`, `gal-12`, `gal-14`), dipotong ke 4:3 oleh `object-fit`.
- **Studi Kasus:** banner memakai `case-3.webp`; galeri memakai `race.webp`, `gal-11.webp`, dan `gal-03.webp`; kartu acara lain memakai foto portofolio.
- **Tentang:** peta kantor berupa embed Google Maps, bukan foto.
- Logo All Fill Dev dan semua tile tanpa foto (CTA gelap, kartu prinsip, timeline).
