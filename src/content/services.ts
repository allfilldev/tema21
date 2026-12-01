export interface Service {
  name: string
  description: string
  featured?: boolean
  /** Halaman detail (fase 2). Baris tanpa href tidak bertautan. */
  href?: string
}

export const servicesIntro = {
  label: 'Layanan',
  title: 'Satu tim untuk setiap jenis acara.',
  lead: 'Ambil satu layanan atau semuanya. Satu project manager memegang acara Anda dari awal sampai akhir.',
}

export const services: Service[] = [
  { name: 'Event Organizer', description: 'Gathering, HUT perusahaan, peresmian, ground breaking, open house.' },
  { name: 'Konferensi & MICE', description: 'Rapat kerja, seminar nasional, konvensi, dan pameran. Bisa hybrid.' },
  { name: 'Show & Konser', description: 'Manajemen panggung, artis, rundown, crowd control, dan keamanan.' },
  {
    name: 'Race Management',
    description: 'Fun run sampai half marathon: rute, izin, timing chip, BIB, water station.',
    featured: true,
    href: '/layanan/race-management',
  },
  { name: 'Produksi & Rental', description: 'Sound system, LED wall, lighting, panggung, tenda, kursi, photobooth.' },
  { name: 'Kreatif & Branding', description: 'Konsep tema, desain visual acara, dokumentasi foto dan video.' },
]

export type ScopeIcon = 'route' | 'bib' | 'pack' | 'water' | 'shield' | 'timer'

export interface Scope {
  icon: ScopeIcon
  title: string
  text: string
}

export const featured = {
  badge: 'Layanan unggulan',
  title: 'Race Management, dari izin jalan sampai hasil resmi.',
  lead: 'Fun run 5K sampai half marathon. Semua yang membuat lomba aman dan tepat waktu ada di satu paket.',
  image: '/images/services/race.webp',
  alt: 'Peserta di garis start pagi hari, gapura start dan jam timer',
  stat: { value: '5.000', unit: 'peserta', caption: 'Fun Run 10K, Magelang' },
  cta: { label: 'Rencanakan event lari', href: '/?acara=lomba-lari#kontak' },
  detail: { label: 'Detail layanan', href: '/layanan/race-management' },
  scopes: [
    { icon: 'route', title: 'Rute dan perizinan', text: 'Survei, ukur jarak, koordinasi aparat.' },
    { icon: 'bib', title: 'Registrasi dan BIB', text: 'Halaman pendaftaran, BIB dengan timing chip.' },
    { icon: 'pack', title: 'Pengambilan race pack', text: 'Jersey dan BIB dengan antrean tertata.' },
    { icon: 'water', title: 'Water station dan medis', text: 'Pos minum, ambulans, dan tim medis.' },
    { icon: 'shield', title: 'Marshal dan keamanan', text: 'Petugas di setiap titik rawan.' },
    { icon: 'timer', title: 'Timing dan hasil live', text: 'Hasil resmi dan sertifikat digital.' },
  ] satisfies Scope[],
}
