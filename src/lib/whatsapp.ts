import { site } from '@/content/site'

/** Link wa.me dengan pesan terisi. */
export function waLink(text?: string, phone: string = site.contact.whatsapp): string {
  return text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`
}

export interface BriefData {
  eventType: string
  date: string
  guests: string
  city?: string
  budget?: string
  notes?: string
}

/** Pesan brief sesuai format PRD. Kolom kosong tidak ikut ditulis. */
export function buildBriefMessage(data: BriefData): string {
  const lines: [string, string | undefined][] = [
    ['Jenis acara', data.eventType],
    ['Tanggal', data.date],
    ['Perkiraan peserta', data.guests],
    ['Kota', data.city],
    ['Kisaran anggaran', data.budget],
    ['Catatan', data.notes],
  ]
  const body = lines
    .filter(([, value]) => value != null && value.trim() !== '')
    .map(([label, value]) => `${label}: ${value!.trim()}`)
    .join('\n')
  const host = site.url.replace(/^https?:\/\//, '')
  return `Halo Sorai, saya mau konsultasi acara.\n\n${body}\n\nDikirim dari tema demo Sorai (${host})`
}
