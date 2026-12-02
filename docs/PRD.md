# PRD: Tema Sorai (EO & MICE)

Dec 1, 2026 · @Alan Ari

Sorai adalah tema showcase company profile untuk event organizer dan MICE di allfilldev.com, dibangun sebagai situs statis Next.js dari mockup beranda yang sudah disetujui.

## Ringkasan dan tujuan

Sorai adalah redesign fiktif dari javamicepro.com (EO dan MICE di Semarang) yang dipakai sebagai portofolio All Fill Dev. Brand-nya mock. Yang dibangun adalah satu halaman beranda panjang sesuai mockup, dengan form brief yang mengirim pesan ke WhatsApp.

| Item | Isi |
| --- | --- |
| Positioning | MICE plus event publik (konser, lomba lari), Race Management sebagai layanan unggulan |
| Gaya | Hero gelap dengan video loop, sisa halaman terang, aksen Grafit (hitam putih) |
| Mockup | [Canvas Tema Sorai](https://claude.ai/artifact/QZrtF7eBCn3WwVR8jPnfnY), artboard "Beranda · versi netral" |
| Aset | [Prompt Generate Gambar: Sorai](https://claude.ai/artifact/MPuBCGsnVRH2ezWbmkHG3H), hasil olahan di `sorai-assets.zip` |
| Domain | `temaN.allfilldev.com`, nomor tema belum ditentukan |

**Ukuran selesai:**

- Tampilan desktop dan mobile sesuai mockup, termasuk semua 28 foto dan video hero.
- Form brief membuka WhatsApp `62895326422692` dengan pesan yang tersusun rapi.
- `pnpm build` lolos tanpa error, Lighthouse mobile minimal 90 untuk Performance, Accessibility, Best Practices, dan SEO.
- Live di subdomain allfilldev.com dengan SSL, tanpa mengganggu app lain di VPS.

## Ruang lingkup

Fase 1 hanya membangun beranda yang sudah ada mockup-nya. Halaman lain baru dibangun setelah mockup-nya dibuat dan disetujui.

| Fase | Route | Isi | Status mockup |
| --- | --- | --- | --- |
| 1 | `/` | Beranda satu halaman panjang, menu header berupa anchor ke section | Disetujui |
| 1 | `/not-found` | Halaman 404 sederhana dengan tombol kembali ke beranda | Tidak perlu |
| 2 (opsional) | `/layanan/race-management` | Detail layanan unggulan, termasuk timeline H-90 sampai H+1 yang sudah ditulis | Belum ada |
| 2 (opsional) | `/portofolio` dan `/portofolio/[slug]` | Daftar lengkap dengan filter, lalu halaman studi kasus | Belum ada |
| 2 (opsional) | `/tentang` | Profil, cara kerja, tim | Belum ada |

**Penyesuaian dari mockup untuk fase 1:**

- Menu header menjadi anchor: Layanan (`#layanan`), Portofolio (`#portofolio`), Rental Alat (`#rental`), FAQ (`#faq`), Kontak (`#kontak`). Menu "Tentang" diganti FAQ karena beranda tidak punya section tentang.
- Baris layanan, kartu portofolio, dan tombol "Lihat semua portofolio" belum mengarah ke halaman lain. Di fase 1 kartu tampil tanpa tautan, dan tombol "Lihat semua" disembunyikan sampai fase 2.

**Tidak termasuk:** CMS atau panel admin, backend dan database, pembayaran, multi bahasa, blog, serta logo dan testimoni klien asli.

## Arsitektur Next.js

Situs statis tanpa backend. Semua konten ada di file TypeScript, halaman dirender saat build, dan hanya bagian yang interaktif yang dikirim sebagai JavaScript ke browser.

| Lapisan | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 15.5, App Router | Pola sama dengan tema Karsa |
| UI | React 19, Server Components sebagai default | Client Component hanya untuk bagian interaktif |
| Bahasa | TypeScript \~5.9 | TypeScript 7 belum kompatibel |
| Styling | Tailwind CSS 4, token di blok `@theme` di `globals.css` | Tanpa library UI |
| Font | Geist 400, 500, 600 via `next/font/local` dari `src/fonts` | Tidak memanggil Google Fonts saat runtime |
| Gambar | `next/image`, file webp di `public/images` | Video di `public/videos` |
| Package manager | pnpm 10 |  |
| Server | `next start` di pm2, di belakang Nginx aaPanel | Sama dengan tema lain |

**Struktur folder**

```text
sorai/
├─ public/
│  ├─ brand/allfilldev-logo.png
│  ├─ images/hero, services, portfolio, rental, gallery/*.webp
│  └─ videos/hero-loop.mp4
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx       font, metadata, Header, Footer, ShowcaseCTA
│  │  ├─ page.tsx         urutan section beranda
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts, robots.ts, opengraph-image (pakai hero-loop.webp)
│  │  └─ globals.css      Tailwind 4, token @theme, keyframes marquee dan wa-ring, sistem gerak (reveal, hero, menu, FAQ)
│  ├─ components/         Logo, Button, Container, SectionHeading, Header, MobileNav, Footer, ShowcaseCTA
│  ├─ sections/           Hero, ClientStrip, Services, FeaturedService, Portfolio, Process,
│  │                       Rental, Testimonial, Gallery, BriefForm, Faq
│  ├─ content/            site.ts, services.ts, portfolio.ts, rental.ts, gallery.ts, faq.ts
│  ├─ lib/                whatsapp.ts (susun pesan dan URL wa.me), cn.ts
│  └─ fonts/              Geist-Regular.woff2, Geist-Medium.woff2, Geist-SemiBold.woff2
└─ README.md
```

**Server dan client**

| Komponen | Jenis | Alasan |
| --- | --- | --- |
| `HeroVideo` | Client | Mengecek `prefers-reduced-motion`, memutar video atau menampilkan poster saja |
| `MobileNav` | Client | Buka tutup menu di layar kecil |
| `PortfolioFilter` | Client | State kategori aktif |
| `BriefForm` | Client | State form, validasi ringan, lalu membuka WhatsApp |
| `ShowcaseCTA` | Client | Disalin dari tema bingkis-hampers |
| `RevealObserver` | Client | Satu IntersectionObserver untuk semua elemen `data-reveal`, dipasang di layout |
| `CountUp` | Client | Angka statistik menghitung naik sekali saat terlihat |
| Section lain, termasuk Galeri dan FAQ | Server | Galeri berjalan dengan CSS, FAQ memakai `<details>` |

Setiap file di `src/content` mengekspor array bertipe (misalnya `PortfolioItem` dengan `title`, `category`, `city`, `meta`, `image`, `alt`). Section hanya membaca data, jadi mengganti isi cukup di satu file.

## Spesifikasi Beranda

Urutan dan isi mengikuti artboard "Beranda · versi netral" di canvas. Semua teks diambil dari mockup dan disimpan di `src/content`.

| No | Section | Anchor | Isi | Komponen dan data | Interaksi |
| --- | --- | --- | --- | --- | --- |
| 1 | Header | - | Logo All Fill Dev putih, "Sorai / Event & MICE Organizer", 5 menu, tombol putih "Minta Penawaran" | `Header`, `MobileNav`, `site.ts` | Sticky. Transparan di atas hero, latar `#0F1012` setelah scroll 80 px. Menu jadi drawer di bawah 768 px |
| 2 | Hero | `#top` | Video loop dengan overlay gelap 62%, chip lokasi, H1 "Kami urus acaranya, Anda fokus ke tamu.", paragraf, 2 CTA, bar 4 angka | `Hero`, `HeroVideo` | Video autoplay tanpa suara, poster saat reduced motion |
| 3 | Klien | - | Kalimat "Dipercaya instansi, BUMN, bank, dan korporasi" dan 6 kotak logo netral | `ClientStrip` | - |
| 4 | Layanan | `#layanan` | 6 baris: nomor, nama, deskripsi, panah. Race Management berlabel "Unggulan" | `Services`, `services.ts` | Hover baris: latar abu |
| 5 | Layanan unggulan | - | Panel foto start lomba lari dengan kartu "5.000 peserta", 6 cakupan berikon, tombol "Rencanakan event lari" | `FeaturedService` | Tombol ke `#kontak` dengan jenis acara terisi "Lomba lari" |
| 6 | Portofolio | `#portofolio` | Filter 6 chip (Semua, MICE, Gathering, Konser, Lomba lari, Pameran) dan 6 kartu acara | `Portfolio`, `PortfolioFilter`, `portfolio.ts` | Filter tanpa reload, kartu tanpa tautan di fase 1 |
| 7 | Cara kerja | - | 4 langkah dengan garis atas, langkah 01 tebal | `Process` | - |
| 8 | Rental alat | `#rental` | Bento 4 × 3: LED wall 2×2, Sound system 1×2, tile grafit "Alat dan kru dalam satu paket", Lighting, Panggung & rigging, Tenda & kursi 2×1, Photobooth | `Rental`, `rental.ts` | "Cek ketersediaan" membuka WhatsApp dengan pesan rental. Di mobile jadi 2 kolom |
| 9 | Testimoni | - | 1 kutipan dengan nama placeholder | `Testimonial` | - |
| 10 | Galeri | - | 14 foto dalam 2 baris selebar layar, label jenis acara dan kota, link Instagram | `Gallery`, `gallery.ts` | Marquee CSS berlawanan arah, berhenti saat hover, statis saat reduced motion |
| 11 | Form brief | `#kontak` | 6 kolom brief, tombol "Kirim brief via WhatsApp", info WhatsApp, email, jam kerja | `BriefForm`, `lib/whatsapp.ts` | Lihat bagian Interaksi |
| 12 | FAQ | `#faq` | 5 pertanyaan, yang pertama terbuka | `Faq`, `faq.ts` | `<details>` bawaan browser |
| 13 | Footer | - | Logo grafit, deskripsi, menu, kota layanan, alamat, Maps, Instagram, keterangan "Tema demo oleh All Fill Dev" | `Footer`, `site.ts` | - |
| 14 | ShowcaseCTA | - | CTA showcase All Fill Dev | `ShowcaseCTA` | Di-render setelah Footer di layout |

## Design tokens Grafit

Tidak ada warna aksen. Kontras datang dari hitam grafit, putih, dan foto atau video. Semua pasangan teks lolos WCAG AA.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--color-ink` | `#15171A` | Teks utama, label kecil, tile "Alat dan kru", tombol di area terang |
| `--color-muted` | `#5A5F69` | Teks sekunder dan deskripsi |
| `--color-subtle` | `#8A8E96` | Nomor baris dan keterangan pelengkap |
| `--color-line` | `#E5E7EB` | Garis pemisah |
| `--color-line-strong` | `#DADDE2` | Border chip filter dan input |
| `--color-surface` | `#F4F5F7` | Latar section abu dan footer |
| `--color-tint` | `#EEF0F3` | Chip "Unggulan" dan kotak ikon |
| `--color-hero` | `#0F1012` | Latar hero dan header setelah scroll |
| `--color-overlay` | `rgb(12 13 15 / 0.62)` | Lapisan di atas video hero |
| `--color-logo` | `#15171A` | Logo di latar terang (footer) |
| `--color-logo-light` | `#FFFFFF` | Logo di latar gelap (header di atas hero) |

| Elemen | Ukuran | Line height | Bobot | Tracking |
| --- | --- | --- | --- | --- |
| H1 hero | `clamp(48px, 6vw, 80px)` | 1.03 | 600 | -0.04em |
| H2 section | 44px (mobile 32px) | 1.1 | 600 | -0.03em |
| Judul kartu | 20 sampai 24px | 1.25 | 600 | -0.02em |
| Paragraf | 16 sampai 18px | 1.6 | 400 | 0 |
| Label kecil, chip, caption | 12 sampai 14px | 1.5 | 500 sampai 600 | 0 |

**Bentuk dan jarak:** tombol dan chip berbentuk pill (999px), kartu dan foto 20px, panel besar 24 sampai 28px, tile galeri 16px, input 12px. Container maksimal 1240px dengan padding samping 40px (mobile 20px). Jarak vertikal section 104px (mobile 72px). Breakpoint memakai default Tailwind (640, 768, 1024, 1280).

```css
@theme {
  --font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --color-ink: #15171A;
  --color-muted: #5A5F69;
  --color-subtle: #8A8E96;
  --color-line: #E5E7EB;
  --color-line-strong: #DADDE2;
  --color-surface: #F4F5F7;
  --color-tint: #EEF0F3;
  --color-hero: #0F1012;
  --color-logo: #15171A;
  --color-logo-light: #FFFFFF;
  --radius-card: 20px;
  --radius-panel: 28px;
}
```

## Interaksi dan logika

Semua interaksi berjalan di browser tanpa server. Semua tombol kontak berakhir di WhatsApp `62895326422692`.

**Form brief ke WhatsApp (`BriefForm`, `lib/whatsapp.ts`)**

| Kolom | Tipe | Wajib | Pilihan atau contoh |
| --- | --- | --- | --- |
| Jenis acara | select | Ya | Konferensi / rapat, Gathering, Konser, Lomba lari, Pameran |
| Tanggal acara | text | Ya | "14 Juni 2027" (teks bebas, karena tanggal sering belum pasti) |
| Perkiraan peserta | text | Ya | "300" |
| Kota | text | Tidak | "Semarang" |
| Kisaran anggaran | select | Tidak | Belum tahu, minta saran · Di bawah Rp100 juta · Rp100 sampai 500 juta · Di atas Rp500 juta |
| Catatan | textarea | Tidak | Tujuan acara, venue, kebutuhan khusus |

Saat dikirim, kolom wajib dicek dulu. Pesan tersusun seperti di bawah, lalu dibuka lewat `https://wa.me/62895326422692?text=<pesan ter-encode>` di tab baru. Kolom kosong tidak ikut ditulis.

```text
Halo Sorai, saya mau konsultasi acara.

Jenis acara: Lomba lari
Tanggal: 14 Juni 2027
Perkiraan peserta: 1.500
Kota: Semarang
Kisaran anggaran: Belum tahu, minta saran
Catatan: Fun run 5K untuk karyawan

Dikirim dari tema demo Sorai (temaN.allfilldev.com)
```

**Tombol lain**

- "Minta Penawaran" di header dan hero ke `#kontak`. "Lihat Portofolio" ke `#portofolio`.
- "Rencanakan event lari" ke `/?acara=lomba-lari#kontak`. `BriefForm` membaca parameter `acara` saat mount dan mengisi jenis acara.
- "Cek ketersediaan" di rental langsung membuka WhatsApp dengan pesan "Halo Sorai, saya mau cek ketersediaan alat untuk acara pada tanggal ...".

**Filter portofolio (`PortfolioFilter`)**: chip berupa `<button aria-pressed>`, state kategori di `useState`, kartu disaring tanpa reload. Semua kategori punya minimal satu acara, jadi tidak perlu tampilan kosong.

**Sistem gerak**: hanya di beranda (landing page), ditambah drawer menu mobile di header yang tampil di semua halaman. Halaman dalam (Tentang, Portofolio, Studi kasus, Race Management, 404) sengaja statis. Komponen bersama memakai prop opt-in: `SectionHeading reveal`, `FaqList animated`, `PortfolioFilter animated`. Karakter halus dan premium, satu kurva `--ease-premium` (`cubic-bezier(0.16, 1, 0.3, 1)`), tanpa library animasi.

| Gerak | Cara | Dipakai di |
| --- | --- | --- |
| Masuk halaman | Kelas `hero-in` (anak naik bergantian, CSS murni), `hero-in-late` (bar angka), `hero-zoom` (poster menyusut dari skala 1,1, tanpa opacity supaya LCP aman) | Hero beranda |
| Parallax hero beranda | `hero-parallax` dan `hero-drift` dengan scroll-driven animation di dalam `@supports`. Browser tanpa dukungan: hero diam | Beranda |
| Muncul saat scroll | Atribut `data-reveal` (varian `fade`, `scale`, `image`) dan `data-reveal-stagger` (anak muncul bergantian, maksimal 8 jeda). `RevealObserver` memberi `data-revealed` | Judul section, logo klien, daftar layanan, kartu, form brief |
| Garis langkah | Kelas `draw-line`: garis grafit tergambar dari kiri | Cara kerja |
| Angka | `CountUp`: HTML server tetap berisi nilai akhir, salinan `sr-only` untuk pembaca layar, nilai bukan angka murni ("H+1") tidak dianimasikan | Bar angka hero, Layanan unggulan |
| Menu mobile | Drawer memudar turun, item bergantian, ikon tiga garis menjadi X. Saat tertutup drawer `inert` | Header |
| FAQ | Ikon + berputar jadi −, jawaban membuka dengan `::details-content` dan `interpolate-size` (Chrome 131+, lainnya langsung terbuka) | Beranda |
| Hover | Panah tombol bergeser, foto rental membesar 1,04, logo klien menjadi grafit | Beranda |

Pengaman: skrip inline di `<head>` memasang `data-motion="on"` sebelum paint. CSS hanya menyembunyikan elemen reveal kalau tanda itu ada dan `prefers-reduced-motion` tidak aktif. Kalau `RevealObserver` tidak jalan dalam 3,5 detik, tanda dicabut sehingga konten tetap tampil.

**Galeri berjalan (`Gallery`)**: tiap baris berisi daftar foto yang digandakan (salinan kedua `aria-hidden`) lalu digeser dengan keyframes `translateX(-50%)` selama sekitar 60 detik. Baris kedua berjalan berlawanan arah. Berhenti saat hover (`animation-play-state: paused`). Saat `prefers-reduced-motion`, animasi mati dan baris bisa digeser manual (`overflow-x: auto`).

**Video hero (`HeroVideo`)**: `<video autoPlay muted loop playsInline preload="metadata">` dengan poster `hero-loop.webp`. Kalau `prefers-reduced-motion` aktif, yang dirender hanya poster lewat `next/image` dengan `priority`. Tidak ada tombol jeda, sesuai keputusan desain.

**Header dan menu mobile**: header sticky, latarnya berubah gelap setelah scroll 80px. Di bawah 768px menu menjadi drawer: tombol `aria-expanded`, tertutup saat link diklik atau tombol Escape ditekan, scroll halaman dikunci selama drawer terbuka. Anchor memakai `scroll-behavior: smooth` dan `scroll-margin-top` setinggi header.

## Aset

Semua aset sudah jadi dan siap disalin dari `sorai-assets.zip` ke `public/`. Total sekitar 4 MB. File mentah dari Flow tetap di `Company-Profile/_assets/sorai/` dan tidak ikut repo.

| Folder | File | Ukuran | Dipakai di |
| --- | --- | --- | --- |
| `public/videos/` | `hero-loop.mp4` | 1280 × 720, 16,8 detik, tanpa audio, 2,5 MB | Latar hero |
| `public/images/hero/` | `hero-loop.webp` | 1280 × 720 | Poster video, gambar OG |
| `public/images/services/` | `race.webp` | 896 × 1120 | Panel Layanan unggulan |
| `public/images/portfolio/` | `case-1` sampai `case-6.webp` | 800 × 600 | Kartu portofolio |
| `public/images/rental/` | `rental-led.webp` | 1152 × 768 | Tile LED wall |
| `public/images/rental/` | `rental-light`, `rental-stage`, `rental-booth.webp` | 600 × 400 | Tile kecil bento |
| `public/images/rental/` | `rental-tent.webp` | 1200 × 400 | Tile lebar Tenda & kursi |
| `public/images/rental/` | `rental-sound.webp` | 600 × 900 | Tile tinggi Sound system |
| `public/images/gallery/` | `gal-01` sampai `gal-14.webp` | 800 × 450, 720 × 480, 480 × 480 | Galeri berjalan |
| `public/brand/` | `allfilldev-logo.png` | dari tema kirana-parfum | Logo sebagai mask |

**Aturan pakai**

- Semua foto memakai `next/image` dengan `fill` dan `object-cover` di dalam wadah berasio tetap, plus `sizes` sesuai lebar slot (misalnya kartu portofolio `(min-width: 1024px) 33vw, 100vw`).
- Hanya poster hero yang memakai `priority`. Foto lain lazy load.
- Teks alt diambil dari deskripsi foto di data, dalam bahasa Indonesia.
- Video tidak diproses `next/image`. Pakai `preload="metadata"` supaya tidak membebani load awal.
- Kalau gambar diganti, hapus folder `.next` sebelum build ulang.

## SEO, performa, aksesibilitas

Target utama adalah Lighthouse mobile minimal 90 di keempat kategori, dengan halaman yang tetap nyaman tanpa animasi.

| Area | Target atau aturan |
| --- | --- |
| Metadata | `lang="id"`, title "Sorai · Event Organizer & MICE di Semarang (Tema Demo)", description satu kalimat, canonical ke `site.url` |
| Open Graph | Gambar `hero-loop.webp`, judul dan deskripsi sama dengan metadata |
| Sitemap dan robots | `sitemap.ts` dan `robots.ts` dari App Router, keputusan index ada di Pertanyaan terbuka |
| Structured data | Tidak memakai schema LocalBusiness karena brand-nya fiktif |
| LCP | Di bawah 2,5 detik di mobile: poster hero `priority`, video `preload="metadata"`, font self-host dengan `display: swap` |
| CLS | Di bawah 0,1: semua foto di wadah berasio tetap, tinggi hero minimal ditetapkan |
| JavaScript | Hanya Client Component di bagian Arsitektur, tanpa library animasi (gerak lewat CSS dan satu IntersectionObserver) |
| Kontras | Semua pasangan teks minimal 4,5:1 (teks besar 3:1) |
| Keyboard | Menu, filter, form, dan FAQ bisa dipakai dengan keyboard. Fokus terlihat dengan ring 2px (grafit di area terang, putih di area gelap) |
| Form | Setiap input punya `<label>`, pesan error teks di bawah kolom wajib |
| Gerak | `prefers-reduced-motion` mematikan video (diganti poster), marquee galeri, reveal, parallax, dan hitung angka |
| Struktur | Satu H1 di hero, H2 per section, area sentuh minimal 44px |

## Tahapan kerja dan kriteria selesai

Pekerjaan dibagi empat tahap. Satu tahap dianggap selesai kalau semua kotaknya tercentang, dan proyek dianggap selesai kalau semua poin "Ukuran selesai" di Ringkasan terpenuhi.

**1. Build** (folder `Company-Profile/sorai`)

- [ ] Scaffold Next.js 15.5, TypeScript \~5.9, Tailwind 4, pnpm 10
- [ ] Font Geist self-host, token `@theme`, `globals.css`
- [ ] Salin `Logo.tsx` dan `.afd-logo-mark` dari kirana-parfum, `ShowcaseCTA` dan keyframes `wa-ring` dari bingkis-hampers
- [ ] `site.ts` (url dan kontak All Fill Dev) dan semua file `src/content` dari teks mockup
- [ ] Komponen dasar: `Container`, `Button`, `SectionHeading`, `Header`, `MobileNav`, `Footer`
- [ ] 11 section sesuai tabel Spesifikasi Beranda
- [ ] `lib/whatsapp.ts`, `BriefForm`, dan prefill dari parameter `acara`
- [ ] `not-found`, metadata, sitemap, robots, gambar OG
- [ ] README: Stack, Jalankan, Halaman, Ubah konten, Gambar, Deploy

**2. Implement aset**

- [ ] Salin isi `sorai-assets.zip` ke `public/`, cek semua path gambar dan video
- [ ] Isi tabel Gambar di README, hapus `.next`

**3. Verifikasi**

- [ ] `pnpm build` lolos tanpa error TypeScript dan ESLint
- [ ] Screenshot desktop 1440px dan mobile 390px, dibandingkan dengan mockup
- [ ] Form brief diuji di HP: WhatsApp terbuka dengan pesan yang benar
- [ ] Diuji dengan reduced motion aktif dan navigasi keyboard saja
- [ ] Lighthouse mobile minimal 90 di keempat kategori

**4. Deploy aaPanel dengan pm2**

- [ ] Tentukan nomor tema dan port kosong (pola temaN = 30NN)
- [ ] Di `/www/wwwroot/temaN.allfilldev.com`: install, build, `pm2 start`, `pm2 save`, `curl -I` mengembalikan 200
- [ ] Tambah `location /` proxy di conf Nginx (salin dari tema7), komentari blok cache statis aaPanel, `nginx -t` lalu reload
- [ ] SSL Let's Encrypt aktif, header `x-powered-by: Next.js` terlihat
- [ ] App lain di VPS tidak disentuh, tidak menjalankan `pm2 update`

## Pertanyaan terbuka

Tujuh keputusan ini sebaiknya dijawab sebelum build dimulai. Tiap poin sudah ada rekomendasi, jadi kalau tidak ada jawaban, build mengikuti rekomendasi itu.

| No | Pertanyaan | Rekomendasi |
| --- | --- | --- |
| 1 | Nomor tema dan port | Nomor berikutnya setelah tema terakhir yang live, port mengikuti pola 30NN |
| 2 | Halaman diindeks mesin pencari atau tidak | `noindex`, karena brand fiktif tapi kontaknya asli milik All Fill Dev |
| 3 | Testimoni masih "\[Nama klien\]" yang terlihat belum selesai | Tanpa nama orang, cukup peran: "Ketua panitia, instansi pemerintah" |
| 4 | Isi 6 kotak logo klien | Logo abstrak buatan sendiri tanpa nama perusahaan nyata |
| 5 | Angka hero (700+ event, 240+ klien, 10+ tahun, 9 kota) berasal dari skala Java MICE | Dipertahankan sebagai angka demo, ditutup keterangan di footer |
| 6 | Kata "tamu." di H1 sekarang sama putihnya dengan teks lain | Dibiarkan polos, konsisten dengan arah Grafit |
| 7 | Halaman fase 2 dibuat sekarang atau nanti | Setelah fase 1 live, mulai dari mockup detail Race Management |
