/**
 * Identitas, kontak, dan teks umum beranda. Ganti blok ini untuk rebrand.
 * TODO sebelum deploy: isi nomor tema (temaN), lihat README bagian Deploy.
 */
export const site = {
  name: 'Sorai',
  tagline: 'Event & MICE Organizer',
  url: 'https://temaN.allfilldev.com',
  title: 'Sorai · Event Organizer & MICE di Semarang (Tema Demo)',
  description:
    'Sorai adalah tema demo event organizer dan MICE dari Semarang untuk rapat, konferensi, gathering, konser, dan lomba lari.',
  footerDescription:
    'Event organizer dan MICE dari Semarang untuk rapat, konferensi, gathering, konser, dan lomba lari.',
  cities: 'Semarang, Jakarta, Bandung, Yogyakarta, Solo, Surabaya, Malang, Bali, Lombok',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    mapsEmbed: 'https://www.google.com/maps?q=Pd.+Bukit+Agung+Sumurboto+Banyumanik+Semarang&output=embed',
    instagram: '@allfilldev',
    instagramUrl: 'https://www.instagram.com/allfilldev',
  },
  /** Penyedia tema, untuk ShowcaseCTA dan kredit footer. */
  studio: {
    name: 'All Fill Dev',
    url: 'https://allfilldev.com',
    whatsapp: '62895326422692',
    message: 'Halo All Fill Dev, saya sudah melihat katalog tema dan ingin konsultasi memilih tema yang cocok untuk usaha saya.',
  },
} as const

export interface NavItem {
  label: string
  href: string
}

/** Fase 2: menu kembali seperti mockup (Tentang menggantikan FAQ). Anchor memakai "/#" supaya jalan dari halaman mana pun. */
export const nav: NavItem[] = [
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Portofolio', href: '/portofolio' },
  { label: 'Rental Alat', href: '/#rental' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Kontak', href: '/#kontak' },
]

export const hero = {
  chip: 'Event organizer & MICE · Semarang',
  title: 'Kami urus acaranya, Anda fokus ke tamu.',
  lead: 'Rapat kerja, konferensi, gathering, konser, sampai lomba lari. Satu tim dari konsep sampai laporan.',
  poster: '/images/hero/hero-loop.webp',
  video: '/videos/hero-loop.mp4',
  posterAlt: 'Panggung acara dengan LED wall dan penonton di ballroom',
  stats: [
    { value: '700+', label: 'Event terselenggara' },
    { value: '240+', label: 'Klien instansi dan korporat' },
    { value: '10+', label: 'Tahun pengalaman' },
    { value: '9', label: 'Kota jangkauan' },
  ],
}

/**
 * Logo mock: nama fiktif, bukan merek nyata (brand Sorai juga fiktif).
 * `variant` mengatur gaya wordmark supaya tiap logo terlihat seperti merek yang berbeda.
 */
export interface ClientLogo {
  name: string
  /** Teks pendamping: di atas nama (stack) atau di belakang nama (split). */
  sub?: string
  variant: 'stack' | 'caps' | 'lower' | 'split'
}

export const clients: { label: string; logos: ClientLogo[] } = {
  label: 'Dipercaya instansi, BUMN, bank, dan korporasi',
  logos: [
    { name: 'Seroja', sub: 'Bank', variant: 'stack' },
    { name: 'Taruma', variant: 'caps' },
    { name: 'Arunika', sub: 'Pemkot', variant: 'stack' },
    { name: 'nawasena', variant: 'lower' },
    { name: 'Sabda', sub: 'telekom', variant: 'split' },
    { name: 'Lintang', sub: 'Group', variant: 'split' },
  ],
}

export interface ProcessStep {
  title: string
  text: string
}

export const process: { label: string; title: string; steps: ProcessStep[] } = {
  label: 'Cara kerja',
  title: 'Empat langkah, satu penanggung jawab.',
  steps: [
    { title: 'Brief dan survei', text: 'Tujuan, tanggal, jumlah peserta, dan anggaran. Survei venue bila perlu.' },
    { title: 'Konsep dan penawaran', text: 'Konsep acara, rundown awal, dan rincian biaya per pos.' },
    { title: 'Produksi dan gladi', text: 'Vendor, alat, dan kru dikunci. Gladi resik sebelum hari H.' },
    { title: 'Hari H dan laporan', text: 'Tim lapangan memimpin acara, lalu laporan dan dokumentasi diserahkan.' },
  ],
}

export const testimonial = {
  quote:
    'Rundown tiga hari berjalan sesuai jadwal. Tim Sorai sigap saat ada perubahan di menit terakhir, dan kami cukup koordinasi dengan satu orang.',
  role: 'Ketua panitia, instansi pemerintah',
}
