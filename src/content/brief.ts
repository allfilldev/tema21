export const eventTypes = ['Konferensi / rapat', 'Gathering', 'Konser', 'Lomba lari', 'Pameran'] as const

/** Nilai parameter `?acara=` ke pilihan jenis acara. */
export const eventSlugs: Record<string, (typeof eventTypes)[number]> = {
  konferensi: 'Konferensi / rapat',
  rapat: 'Konferensi / rapat',
  gathering: 'Gathering',
  konser: 'Konser',
  'lomba-lari': 'Lomba lari',
  pameran: 'Pameran',
}

export const budgets = [
  'Belum tahu, minta saran',
  'Di bawah Rp100 juta',
  'Rp100 sampai 500 juta',
  'Di atas Rp500 juta',
] as const

export const briefIntro = {
  label: 'Minta penawaran',
  title: 'Ceritakan acara Anda.',
  lead: 'Isi kolom di samping. Pesannya tersusun otomatis dan terkirim ke WhatsApp tim kami, lalu kami balas dengan konsep awal dan estimasi biaya.',
  submit: 'Kirim brief via WhatsApp',
}
