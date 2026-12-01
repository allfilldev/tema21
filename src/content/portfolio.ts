export const categories = ['Semua', 'MICE', 'Gathering', 'Konser', 'Lomba lari', 'Pameran'] as const
export type Category = Exclude<(typeof categories)[number], 'Semua'>

export interface Photo {
  src: string
  alt: string
}

export interface CaseStudy {
  /** Judul panjang di halaman studi kasus. */
  headline: string
  client: string
  duration: string
  guests: string
  services: string
  challenge: string
  work: string[]
  results: { value: string; label: string }[]
  quote?: { text: string; role: string }
  gallery: Photo[]
}

export interface PortfolioItem {
  slug: string
  title: string
  category: Category
  city: string
  meta: string
  image: string
  alt: string
  /** Tampil di beranda (6 kartu pertama). */
  home?: boolean
  study: CaseStudy
}

export const portfolioIntro = {
  label: 'Portofolio',
  title: 'Acara yang sudah kami tangani.',
  lead: 'Rapat kerja, gala, konser, lomba lari, dan pameran di sembilan kota. Pilih kategori untuk menyaring.',
}

const p = (src: string, alt: string): Photo => ({ src, alt })
const gal = (n: number) => `/images/gallery/gal-${String(n).padStart(2, '0')}.webp`

/** Semua nama klien disamarkan dan semua angka adalah contoh untuk tema demo. */
export const portfolio: PortfolioItem[] = [
  {
    slug: 'rakernas-instansi-pemerintah-surabaya',
    title: 'Rapat Kerja Nasional instansi pemerintah',
    category: 'MICE',
    city: 'Surabaya',
    meta: '1.200 peserta · 3 hari · hybrid',
    image: '/images/portfolio/case-1.webp',
    alt: 'Ballroom hotel penuh peserta rapat, panggung dengan LED wall',
    home: true,
    study: {
      headline: 'Rapat Kerja Nasional, 1.200 peserta dari 34 provinsi dalam tiga hari.',
      client: 'Instansi pemerintah (nama disamarkan)',
      duration: '3 hari, persiapan 6 minggu',
      guests: '1.200 peserta, 400 online',
      services: 'Konferensi & MICE, Produksi',
      challenge: 'Peserta datang dari seluruh provinsi dengan jadwal kedatangan berbeda. Sidang pleno dan enam sidang komisi harus berjalan bersamaan, sebagian peserta ikut dari daerah secara online.',
      work: [
        'Registrasi dan penjemputan peserta di bandara dan stasiun.',
        'Satu ballroom pleno dan enam ruang komisi dengan sound dan layar masing-masing.',
        'Streaming pleno dan moderasi peserta online.',
        'Notulen per komisi dan rekap hasil rapat di hari terakhir.',
      ],
      results: [
        { value: '1.200', label: 'peserta terdaftar' },
        { value: '7', label: 'ruang sidang berjalan paralel' },
        { value: '400', label: 'peserta online' },
        { value: '3 hari', label: 'rundown sesuai jadwal' },
      ],
      quote: { text: 'Rundown tiga hari berjalan sesuai jadwal, dan kami cukup koordinasi dengan satu orang.', role: 'Ketua panitia, instansi pemerintah' },
      gallery: [
        p(gal(8), 'Meja rapat U-shape dengan layar presentasi'),
        p(gal(12), 'Kamera streaming dan operator di belakang audiens'),
        p(gal(1), 'Peserta seminar di ruang konvensi'),
      ],
    },
  },
  {
    slug: 'gala-hut-25-perusahaan-manufaktur-semarang',
    title: 'Gala malam HUT ke-25 perusahaan manufaktur',
    category: 'Gathering',
    city: 'Semarang',
    meta: '800 tamu · 1 malam',
    image: '/images/portfolio/case-2.webp',
    alt: 'Gala dinner dengan meja bundar dan lampu panggung hangat',
    home: true,
    study: {
      headline: 'Gala malam HUT ke-25, 800 tamu dalam satu ballroom.',
      client: 'Perusahaan manufaktur (nama disamarkan)',
      duration: '1 malam, persiapan 5 minggu',
      guests: '800 tamu',
      services: 'Event Organizer, Kreatif & Branding',
      challenge: 'Tamu terdiri dari karyawan, mitra, dan pejabat daerah. Acara harus terasa meriah untuk karyawan tapi tetap formal di sesi sambutan.',
      work: [
        'Konsep tema perak dan dekorasi panggung dengan LED wall.',
        'Rundown dua babak: sesi formal lalu hiburan dan doorprize.',
        'Video perjalanan 25 tahun perusahaan.',
        'Pengaturan meja dan penerima tamu VIP.',
      ],
      results: [
        { value: '800', label: 'tamu hadir' },
        { value: '2 babak', label: 'formal dan hiburan' },
        { value: '1', label: 'video sejarah perusahaan' },
        { value: '4 jam', label: 'acara sesuai rundown' },
      ],
      gallery: [
        p(gal(2), 'Meja gala dengan dekorasi bunga'),
        p(gal(14), 'Pemenang menerima piala di panggung'),
        p(gal(13), 'Karyawan bersorak di aula dengan panggung dekorasi'),
      ],
    },
  },
  {
    slug: 'fun-run-10k-bank-daerah-magelang',
    title: 'Fun Run 10K bank daerah',
    category: 'Lomba lari',
    city: 'Magelang',
    meta: '5.000 peserta · 1 hari',
    image: '/images/portfolio/case-3.webp',
    alt: 'Peserta lari melintas jalan desa dengan latar candi dan bukit',
    home: true,
    study: {
      headline: 'Fun Run 10K bank daerah, 5.000 pelari di jalan desa dan kawasan candi.',
      client: 'Bank daerah (nama disamarkan)',
      duration: '1 hari, persiapan 10 minggu',
      guests: '5.000 pelari',
      services: 'Race Management, Produksi',
      challenge: 'Klien ingin lomba lari yang melewati desa wisata dan kawasan candi, dengan jalan yang tetap dipakai warga. Rute harus ditutup sesingkat mungkin, dan peserta datang dari banyak kota sehari sebelumnya.',
      work: [
        'Survei tiga alternatif rute bersama aparat desa, lalu memilih rute yang hanya menutup jalan selama empat jam.',
        'Mengurus izin kepolisian, dishub, dan pengelola kawasan candi.',
        'Registrasi online dengan kuota per kategori, BIB dengan timing chip.',
        'Race pack collection dua hari di hotel mitra dengan antrean per jam.',
        'Enam water station, tiga pos medis, dua ambulans, dan 120 marshal.',
        'Hasil live dan sertifikat digital terbit di hari yang sama.',
      ],
      results: [
        { value: '5.000', label: 'peserta finish sebelum cut-off' },
        { value: '4 jam', label: 'penutupan jalan, sesuai izin' },
        { value: '6', label: 'water station sepanjang rute' },
        { value: 'H+1', label: 'hasil resmi dan laporan diserahkan' },
      ],
      quote: {
        text: 'Jalan desa dibuka lagi tepat waktu dan warga tidak komplain. Itu yang paling kami khawatirkan sejak awal.',
        role: 'Ketua panitia, bank daerah',
      },
      gallery: [
        p('/images/services/race.webp', 'Peserta di garis start pagi hari'),
        p(gal(11), 'Antrean pengambilan race pack'),
        p('/images/portfolio/sk-water.webp', 'Relawan membagikan air ke pelari di water station jalan desa'),
        p(gal(3), 'Pelari melewati pita finish pagi hari'),
      ],
    },
  },
  {
    slug: 'konser-hut-kawasan-industri-semarang',
    title: 'Konser HUT kawasan industri',
    category: 'Konser',
    city: 'Semarang',
    meta: '8.000 penonton · 1 malam',
    image: '/images/portfolio/case-4.webp',
    alt: 'Konser outdoor malam, penonton ramai dan lampu panggung',
    home: true,
    study: {
      headline: 'Konser HUT kawasan industri, 8.000 penonton di lapangan terbuka.',
      client: 'Pengelola kawasan industri (nama disamarkan)',
      duration: '1 malam, persiapan 8 minggu',
      guests: '8.000 penonton',
      services: 'Show & Konser, Produksi & Rental',
      challenge: 'Penonton adalah karyawan pabrik dan keluarganya, datang bersamaan setelah jam kerja. Lapangan hanya punya dua akses keluar masuk.',
      work: [
        'Panggung 12 × 8 meter dengan line array dan LED wall.',
        'Gelang masuk per perusahaan untuk mengatur antrean.',
        'Crowd control, barikade, dan pos keamanan bersama aparat.',
        'Manajemen artis dan rundown tiga penampil.',
      ],
      results: [
        { value: '8.000', label: 'penonton' },
        { value: '3', label: 'penampil utama' },
        { value: '0', label: 'insiden keamanan tercatat' },
        { value: '45 menit', label: 'waktu pengosongan lapangan' },
      ],
      gallery: [
        p(gal(5), 'Penyanyi di panggung dengan lampu sorot'),
        p('/images/rental/rental-sound.webp', 'Speaker line array di sisi panggung konser'),
        p('/images/rental/rental-light.webp', 'Lampu moving head menyorot panggung'),
      ],
    },
  },
  {
    slug: 'expo-produk-umkm-yogyakarta',
    title: 'Expo produk UMKM daerah',
    category: 'Pameran',
    city: 'Yogyakarta',
    meta: '120 booth · 4 hari',
    image: '/images/portfolio/case-5.webp',
    alt: 'Lorong pameran dengan booth berjajar dan pengunjung',
    home: true,
    study: {
      headline: 'Expo produk UMKM, 120 booth selama empat hari.',
      client: 'Dinas koperasi daerah (nama disamarkan)',
      duration: '4 hari, persiapan 7 minggu',
      guests: '120 peserta pameran',
      services: 'Konferensi & MICE, Produksi & Rental',
      challenge: 'Sebagian besar peserta pameran baru pertama kali ikut expo. Mereka butuh booth siap pakai dan jadwal loading yang jelas.',
      work: [
        'Layout hall dan booth standar 3 × 3 meter dengan papan nama seragam.',
        'Jadwal loading per zona supaya lorong tidak macet.',
        'Panggung talkshow dan demo produk harian.',
        'Data pengunjung lewat registrasi QR di pintu masuk.',
      ],
      results: [
        { value: '120', label: 'booth terisi' },
        { value: '4 hari', label: 'pameran' },
        { value: '12', label: 'sesi talkshow dan demo' },
        { value: '1', label: 'laporan data pengunjung' },
      ],
      gallery: [
        p(gal(4), 'Pengunjung di lorong booth pameran'),
        p('/images/rental/rental-tent.webp', 'Deretan tenda sarnafil putih dan kursi di halaman'),
        p('/images/rental/rental-booth.webp', 'Sudut photobooth dengan backdrop polos dan lampu ring'),
      ],
    },
  },
  {
    slug: 'family-gathering-karyawan-bumn-bali',
    title: 'Family gathering karyawan BUMN',
    category: 'Gathering',
    city: 'Bali',
    meta: '450 peserta · 2 hari',
    image: '/images/portfolio/case-6.webp',
    alt: 'Karyawan bermain games tim di tepi pantai sore hari',
    home: true,
    study: {
      headline: 'Family gathering BUMN, 450 karyawan dan keluarga di tepi pantai.',
      client: 'BUMN (nama disamarkan)',
      duration: '2 hari 1 malam, persiapan 6 minggu',
      guests: '450 peserta termasuk anak',
      services: 'Event Organizer',
      challenge: 'Peserta berangkat dari tiga kota dengan usia dari anak kecil sampai pensiunan. Kegiatan harus cocok untuk semua umur.',
      work: [
        'Koordinasi penerbangan, bus, dan kamar hotel untuk 450 orang.',
        'Games tim di pantai yang dibagi per kelompok usia.',
        'Malam keakraban dengan panggung dan doorprize.',
        'Tim medis dan pengawas anak selama kegiatan pantai.',
      ],
      results: [
        { value: '450', label: 'peserta' },
        { value: '3', label: 'kota keberangkatan' },
        { value: '18', label: 'kelompok games' },
        { value: '2 hari', label: 'tanpa perubahan jadwal' },
      ],
      gallery: [
        p(gal(7), 'Karyawan bermain games tim di pantai'),
        p(gal(9), 'Tamu berpose di photobooth'),
        p(gal(13), 'Karyawan bersorak di aula dengan panggung dekorasi'),
      ],
    },
  },
  {
    slug: 'seminar-nasional-asosiasi-profesi-jakarta',
    title: 'Seminar nasional asosiasi profesi',
    category: 'MICE',
    city: 'Jakarta',
    meta: '600 peserta · 2 hari',
    image: gal(1),
    alt: 'Peserta seminar di ruang konvensi',
    study: {
      headline: 'Seminar nasional asosiasi profesi, 600 peserta dan 14 pembicara.',
      client: 'Asosiasi profesi (nama disamarkan)',
      duration: '2 hari, persiapan 6 minggu',
      guests: '600 peserta',
      services: 'Konferensi & MICE',
      challenge: 'Peserta butuh sertifikat dengan satuan kredit profesi, jadi kehadiran tiap sesi harus tercatat rapi.',
      work: [
        'Registrasi online dan check-in QR per sesi.',
        'Koordinasi 14 pembicara, materi, dan jadwal gladi.',
        'Dua ruang paralel dengan moderator dan operator.',
        'Sertifikat digital terkirim otomatis setelah acara.',
      ],
      results: [
        { value: '600', label: 'peserta' },
        { value: '14', label: 'pembicara' },
        { value: '2', label: 'ruang paralel' },
        { value: 'H+2', label: 'sertifikat terkirim' },
      ],
      gallery: [
        p(gal(12), 'Kamera streaming dan operator di belakang audiens'),
        p(gal(8), 'Meja rapat U-shape dengan layar presentasi'),
        p('/images/rental/rental-led.webp', 'LED wall besar menyala di panggung ballroom'),
      ],
    },
  },
  {
    slug: 'konferensi-hybrid-perbankan-semarang',
    title: 'Konferensi hybrid perbankan',
    category: 'MICE',
    city: 'Semarang',
    meta: '350 peserta di lokasi · 1.200 online',
    image: gal(12),
    alt: 'Kamera streaming dan operator di belakang audiens',
    study: {
      headline: 'Konferensi hybrid perbankan, 350 peserta di lokasi dan 1.200 online.',
      client: 'Bank swasta (nama disamarkan)',
      duration: '1 hari, persiapan 5 minggu',
      guests: '350 di lokasi, 1.200 online',
      services: 'Konferensi & MICE, Produksi',
      challenge: 'Peserta online harus bisa bertanya langsung ke panel, dan siaran tidak boleh putus selama sesi direksi.',
      work: [
        'Tiga kamera, switcher, dan dua jalur internet cadangan.',
        'Moderator khusus untuk pertanyaan peserta online.',
        'Studio kecil untuk pembicara yang hadir dari jarak jauh.',
        'Rekaman lengkap dan potongan video per sesi.',
      ],
      results: [
        { value: '1.550', label: 'peserta total' },
        { value: '3', label: 'kamera live' },
        { value: '2', label: 'jalur internet cadangan' },
        { value: '0', label: 'siaran terputus' },
      ],
      gallery: [
        p(gal(1), 'Peserta seminar di ruang konvensi'),
        p('/images/rental/rental-led.webp', 'LED wall besar menyala di panggung ballroom'),
        p('/images/portfolio/case-1.webp', 'Ballroom hotel penuh peserta rapat'),
      ],
    },
  },
  {
    slug: 'peluncuran-produk-otomotif-jakarta',
    title: 'Peluncuran produk otomotif',
    category: 'Pameran',
    city: 'Jakarta',
    meta: '400 tamu undangan · 1 malam',
    image: gal(10),
    alt: 'Unveiling produk di panggung dengan konfeti',
    study: {
      headline: 'Peluncuran produk otomotif, satu momen unveiling untuk 400 tamu.',
      client: 'Distributor otomotif (nama disamarkan)',
      duration: '1 malam, persiapan 6 minggu',
      guests: '400 tamu undangan dan media',
      services: 'Event Organizer, Produksi & Rental',
      challenge: 'Produk baru harus tetap tertutup sampai detik unveiling, termasuk saat loading dan gladi.',
      work: [
        'Panggung putar dengan kain penutup dan konfeti.',
        'Gladi tertutup dengan akses kru terbatas.',
        'Area test drive dan photobooth untuk tamu.',
        'Konferensi pers dan materi untuk media.',
      ],
      results: [
        { value: '400', label: 'tamu dan media' },
        { value: '1', label: 'momen unveiling' },
        { value: '60', label: 'sesi test drive' },
        { value: '35', label: 'media hadir' },
      ],
      gallery: [
        p('/images/rental/rental-led.webp', 'LED wall besar menyala di panggung ballroom'),
        p('/images/rental/rental-light.webp', 'Lampu moving head menyorot panggung'),
        p(gal(9), 'Tamu berpose di photobooth'),
      ],
    },
  },
  {
    slug: 'charity-run-5k-semarang',
    title: 'Charity run 5K rumah sakit swasta',
    category: 'Lomba lari',
    city: 'Semarang',
    meta: '1.500 peserta · 1 hari',
    image: gal(3),
    alt: 'Pelari melewati pita finish pagi hari',
    study: {
      headline: 'Charity run 5K, 1.500 pelari untuk penggalangan dana.',
      client: 'Rumah sakit swasta (nama disamarkan)',
      duration: '1 hari, persiapan 7 minggu',
      guests: '1.500 pelari',
      services: 'Race Management',
      challenge: 'Sebagian biaya pendaftaran disumbangkan, jadi laporan peserta dan donasi harus bisa dipertanggungjawabkan.',
      work: [
        'Rute 5K di kawasan car free day dengan izin pemkot.',
        'Registrasi online dengan rekap donasi per peserta.',
        'Pos medis dari rumah sakit penyelenggara.',
        'Panggung finish dengan penyerahan donasi simbolis.',
      ],
      results: [
        { value: '1.500', label: 'pelari' },
        { value: '3', label: 'water station' },
        { value: '1', label: 'laporan donasi' },
        { value: '2 jam', label: 'penutupan rute' },
      ],
      gallery: [
        p(gal(11), 'Antrean pengambilan race pack'),
        p('/images/portfolio/sk-water.webp', 'Relawan membagikan air ke pelari'),
        p('/images/services/race.webp', 'Peserta di garis start pagi hari'),
      ],
    },
  },
  {
    slug: 'konser-amal-alumni-solo',
    title: 'Konser amal alumni universitas',
    category: 'Konser',
    city: 'Solo',
    meta: '2.500 penonton · 1 malam',
    image: gal(5),
    alt: 'Penyanyi di panggung dengan lampu sorot',
    study: {
      headline: 'Konser amal alumni, 2.500 penonton di gedung olahraga.',
      client: 'Ikatan alumni universitas (nama disamarkan)',
      duration: '1 malam, persiapan 6 minggu',
      guests: '2.500 penonton',
      services: 'Show & Konser',
      challenge: 'Panitia adalah relawan alumni dengan waktu terbatas. Penjualan tiket dan sponsor harus berjalan sambil persiapan produksi.',
      work: [
        'Penjualan tiket online dan penukaran gelang di lokasi.',
        'Panggung, sound, dan lighting untuk gedung olahraga.',
        'Rundown penampil alumni dan bintang tamu.',
        'Laporan penjualan tiket dan dana terkumpul.',
      ],
      results: [
        { value: '2.500', label: 'penonton' },
        { value: '6', label: 'penampil' },
        { value: '1', label: 'laporan dana' },
        { value: '3 jam', label: 'pertunjukan' },
      ],
      gallery: [
        p('/images/portfolio/case-4.webp', 'Konser malam, penonton ramai dan lampu panggung'),
        p('/images/rental/rental-sound.webp', 'Speaker line array di sisi panggung konser'),
        p('/images/rental/rental-light.webp', 'Lampu moving head menyorot panggung'),
      ],
    },
  },
  {
    slug: 'malam-penghargaan-karyawan-semarang',
    title: 'Malam penghargaan karyawan',
    category: 'Gathering',
    city: 'Semarang',
    meta: '300 tamu · 1 malam',
    image: gal(14),
    alt: 'Pemenang menerima piala di panggung',
    study: {
      headline: 'Malam penghargaan karyawan, 24 kategori dalam satu malam.',
      client: 'Perusahaan distribusi (nama disamarkan)',
      duration: '1 malam, persiapan 4 minggu',
      guests: '300 tamu',
      services: 'Event Organizer, Kreatif & Branding',
      challenge: 'Ada 24 kategori penghargaan, tapi acara tidak boleh lebih dari tiga jam.',
      work: [
        'Rundown ketat dengan video nominasi per kategori.',
        'Piala, sertifikat, dan backdrop panggung.',
        'Jalur naik turun panggung untuk pemenang.',
        'Dokumentasi foto setiap pemenang.',
      ],
      results: [
        { value: '24', label: 'kategori' },
        { value: '300', label: 'tamu' },
        { value: '2 jam 50 menit', label: 'durasi acara' },
        { value: '72', label: 'video nominasi' },
      ],
      gallery: [
        p(gal(2), 'Meja gala dengan dekorasi bunga'),
        p(gal(13), 'Karyawan bersorak di aula dengan panggung dekorasi'),
        p('/images/rental/rental-stage.webp', 'Kru merakit rangka truss panggung'),
      ],
    },
  },
]

export function getPortfolio(slug: string): PortfolioItem | undefined {
  return portfolio.find((item) => item.slug === slug)
}

/** Acara lain: kategori sama lebih dulu, lalu sisanya. */
export function relatedPortfolio(slug: string, count = 3): PortfolioItem[] {
  const current = getPortfolio(slug)
  const others = portfolio.filter((item) => item.slug !== slug)
  if (!current) return others.slice(0, count)
  const same = others.filter((item) => item.category === current.category)
  const rest = others.filter((item) => item.category !== current.category)
  return [...same, ...rest].slice(0, count)
}
