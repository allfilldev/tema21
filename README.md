# Sorai · Tema EO & MICE

Tema showcase company profile untuk event organizer dan MICE, bagian dari portofolio All Fill Dev. Brand Sorai fiktif (redesign dari javamicepro.com). Kontak yang tampil adalah kontak All Fill Dev. Spesifikasi lengkap ada di `docs/PRD.md`.

## Stack

- Next.js 15.5 (App Router), React 19, TypeScript 5.9
- Tailwind CSS 4, token Grafit di blok `@theme` di `src/app/globals.css`
- Font Geist 400, 500, 600 self-host di `src/fonts` (lisensi OFL)
- Situs statis tanpa backend. Client Component hanya: `HeaderShell`, `NavLinks`, `MobileNav`, `HeroVideo`, `PortfolioFilter`, `BriefForm`, `ShowcaseCTA`, `RevealObserver`, `CountUp`
- Animasi hanya di beranda, tanpa library: CSS di `globals.css` dan satu IntersectionObserver (`RevealObserver`). Rincian di `docs/PRD.md` bagian Sistem gerak
- pnpm (lockfile dibuat dengan pnpm 12, aman dipakai dengan pnpm 10 ke atas)

## Jalankan

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # wajib lolos tanpa error TypeScript dan ESLint
pnpm start -p 3000
```

## Halaman

| Route | Isi |
| --- | --- |
| `/` | Beranda: Hero, Klien, Layanan, Layanan unggulan, Portofolio (6 pilihan), Cara kerja, Rental, Testimoni, Galeri, Form brief, FAQ |
| `/?acara=lomba-lari#kontak` | Beranda dengan jenis acara di form brief terisi (slug lain: `konferensi`, `gathering`, `konser`, `pameran`) |
| `/layanan/race-management` | Fase 2: format lomba, cakupan, timeline H-90 sampai H+1 (draft, menunggu review), studi kasus, FAQ |
| `/portofolio` | Fase 2: 12 acara dengan filter kategori |
| `/portofolio/[slug]` | Fase 2: studi kasus per acara (12 halaman statis) |
| `/tentang` | Fase 2: profil, prinsip kerja, tim inti (peran saja), alur kerja, kantor dan peta |
| 404 | `src/app/not-found.tsx` |
| `/robots.txt`, `/sitemap.xml` | Semua crawler ditolak dan meta `noindex` aktif, karena brand fiktif |

Menu header: Layanan (`/#layanan`), Portofolio, Rental Alat (`/#rental`), Tentang, Kontak (`/#kontak`). Baris Race Management di beranda menuju halaman detailnya; layanan lain belum punya halaman.

## Ubah konten

Semua teks ada di `src/content`, section hanya membaca data.

| File | Isi |
| --- | --- |
| `site.ts` | Nama, `url`, title, kontak, menu, hero dan 4 angka, 6 logo klien mock (nama fiktif), cara kerja, testimoni, pesan ShowcaseCTA |
| `services.ts` | 6 layanan dan panel Race Management (6 cakupan, tombol) |
| `portfolio.ts` | Kategori filter dan 12 acara beserta studi kasusnya (`home: true` = tampil di beranda) |
| `race.ts` | Halaman Race Management: format lomba, cakupan, timeline, FAQ |
| `about.ts` | Halaman Tentang: hero, prinsip kerja, tim inti |
| `rental.ts` | Tile bento rental dan pesan WhatsApp "Cek ketersediaan" |
| `gallery.ts` | 2 baris foto galeri berjalan |
| `brief.ts` | Pilihan jenis acara, kisaran anggaran, slug `?acara=` |
| `faq.ts` | 5 pertanyaan |

Format pesan form brief ada di `src/lib/whatsapp.ts` (`buildBriefMessage`). Kolom kosong tidak ikut ditulis.

## Gambar

Semua foto webp di `public/images`, video di `public/videos`. Total sekitar 4 MB. File mentah dari Flow ada di `Company-Profile/_assets/sorai/` dan tidak ikut repo.

| Folder | File | Ukuran | Dipakai di |
| --- | --- | --- | --- |
| `public/videos/` | `hero-loop.mp4` | 1280 × 720, 16,8 detik, tanpa audio, 2,5 MB | Latar hero |
| `public/images/hero/` | `hero-loop.webp` | 1280 × 720 | Poster video (LCP), sumber `src/app/opengraph-image.jpg` |
| `public/images/services/` | `race.webp` | 896 × 1120 | Panel Layanan unggulan |
| `public/images/portfolio/` | `case-1` sampai `case-6.webp` | 800 × 600 | Kartu portofolio |
| `public/images/rental/` | `rental-led.webp` | 1152 × 768 | Tile LED wall |
| `public/images/rental/` | `rental-sound.webp` | 600 × 900 | Tile Sound system |
| `public/images/rental/` | `rental-light`, `rental-stage`, `rental-booth.webp` | 600 × 400 | Tile Lighting, Panggung, Photobooth |
| `public/images/rental/` | `rental-tent.webp` | 1200 × 400 | Tile Tenda & kursi |
| `public/images/gallery/` | `gal-01`, `04`, `06`, `10`, `12`, `14.webp` | 720 × 480 | Galeri (tile 3:2) |
| `public/images/gallery/` | `gal-02`, `05`, `09`, `11.webp` | 480 × 480 | Galeri (tile 1:1) |
| `public/images/gallery/` | `gal-03`, `07`, `08`, `13.webp` | 800 × 450 | Galeri (tile 16:9) |
| `public/images/tentang/` | `tentang-tim.webp` | 1376 × 602 | Fase 2, Tentang: banner foto tim (16:7) |
| `public/images/tentang/` | `tim-1` sampai `tim-4.webp` | 720 × 900 | Fase 2, Tentang: potret Project Manager, Show Director, Race Director, Produksi & Teknis |
| `public/images/portfolio/` | `sk-water.webp` | 800 × 600 | Fase 2, Studi Kasus: galeri dokumentasi |
| `public/brand/` | `allfilldev-logo.png` | dari tema kirana-parfum | Logo sebagai mask (`logo-mask`) |

Galeri baris 1 berisi `gal-01` sampai `gal-07`, baris 2 berisi `gal-08` sampai `gal-14`. Kalau gambar diganti, hapus folder `.next` sebelum build ulang. Kalau `hero-loop.webp` diganti, buat ulang `src/app/opengraph-image.jpg` (1200 × 630).

## Deploy (aaPanel, pm2)

Ganti `N` dengan nomor tema dan `30NN` dengan port kosong.

1. Isi `url` di `src/content/site.ts` dengan `https://temaN.allfilldev.com`.
2. Cek port kosong: `ss -ltnp | grep ':30NN'`.
3. Push repo ini ke remote Anda, lalu di VPS:
   ```bash
   cd /www/wwwroot/temaN.allfilldev.com
   git clone <url-repo> .        # pertama kali (folder harus kosong)
   # update berikutnya: git pull
   pnpm install --frozen-lockfile && pnpm build
   pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1
   pm2 save
   curl -I http://127.0.0.1:30NN   # harus 200
   ```
   Update berikutnya cukup `git pull && pnpm install --frozen-lockfile && pnpm build && pm2 restart temaN-allfilldev`.
4. Backup `/www/server/panel/vhost/nginx/temaN.allfilldev.com.conf`, lalu tambahkan setelah baris include extension (salin dari conf tema7):
   ```nginx
   location / {
       proxy_pass http://127.0.0.1:30NN;
       proxy_http_version 1.1;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
       proxy_read_timeout 60s;
       proxy_buffering off;
   }
   ```
5. Komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), kalau tidak CSS dan JS jadi 404.
6. `nginx -t && nginx -s reload`, lalu cek header `x-powered-by: Next.js`.
7. Aktifkan SSL Let's Encrypt di aaPanel. Kalau yang muncul halaman "Congratulations", blok proxy belum terpasang atau domain salah ketik.

Jangan menjalankan `pm2 update` dan jangan me-restart app lain di VPS.
