export interface FaqItem {
  q: string
  a: string
}

export const faqIntro = {
  label: 'FAQ',
  title: 'Pertanyaan yang sering masuk.',
  lead: 'Belum terjawab? Tanya langsung lewat WhatsApp.',
}

export const faq: FaqItem[] = [
  {
    q: 'Berapa lama waktu persiapan yang ideal?',
    a: 'Rapat atau gathering umumnya 3 sampai 6 minggu. Konser dan lomba lari 2 sampai 3 bulan karena perizinan dan produksi.',
  },
  { q: 'Bisa sewa alat tanpa jasa EO?', a: 'Bisa, dengan atau tanpa operator.' },
  {
    q: 'Melayani acara di luar Semarang?',
    a: 'Ya. Kantor kami di Semarang, dan tim terbiasa bekerja di kota lain di Jawa, Bali, dan Lombok.',
  },
  { q: 'Bisa membuat acara hybrid?', a: 'Bisa. Streaming, kamera multi-angle, dan moderasi peserta online kami siapkan.' },
  {
    q: 'Bagaimana sistem pembayarannya?',
    a: 'Disepakati di penawaran, umumnya uang muka saat kontrak dan pelunasan setelah acara.',
  },
]
