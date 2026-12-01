export const aboutHero = {
  title: 'Tim event dari Semarang, satu penanggung jawab untuk setiap acara.',
  lead: 'Sorai mengurus rapat, konferensi, gathering, konser, dan lomba lari untuk instansi, BUMN, bank, dan korporasi. Kami mulai dari tim kecil, dan sampai sekarang setiap acara tetap dipegang satu project manager dari brief sampai laporan.',
  image: '/images/tentang/tentang-tim.webp',
  alt: 'Tim Sorai berkaos hitam berdiri di depan panggung yang sedang dirakit di ballroom',
}

export const principles = [
  { title: 'Satu kontak', text: 'Panitia cukup berkoordinasi dengan satu project manager. Dia yang mengatur vendor, kru, dan rundown.' },
  { title: 'Biaya per pos', text: 'Penawaran dirinci per pos, dari venue sampai konsumsi kru, supaya mudah disesuaikan dengan anggaran.' },
  { title: 'Rencana cadangan', text: 'Cuaca, listrik, dan keterlambatan pembicara sudah punya rencana B yang disepakati sebelum hari H.' },
]

export interface TeamRole {
  role: string
  scope: string
  image: string
  alt: string
}

/** Hanya peran, tanpa nama orang (brand fiktif). */
export const team: TeamRole[] = [
  { role: 'Project Manager', scope: 'Brief, anggaran, dan koordinasi panitia', image: '/images/tentang/tim-1.webp', alt: 'Project manager memegang tablet di ballroom' },
  { role: 'Show Director', scope: 'Rundown, panggung, dan pengisi acara', image: '/images/tentang/tim-2.webp', alt: 'Show director dengan headset intercom di belakang panggung' },
  { role: 'Race Director', scope: 'Rute, perizinan, marshal, dan timing', image: '/images/tentang/tim-3.webp', alt: 'Race director memegang radio di pinggir jalan saat lomba lari' },
  { role: 'Produksi & Teknis', scope: 'Sound, lighting, LED wall, dan rigging', image: '/images/tentang/tim-4.webp', alt: 'Kru teknis di meja mixer sound saat konser' },
]
