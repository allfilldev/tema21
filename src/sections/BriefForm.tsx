'use client'

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { briefIntro, budgets, eventSlugs, eventTypes } from '@/content/brief'
import { site } from '@/content/site'
import { buildBriefMessage, waLink, type BriefData } from '@/lib/whatsapp'

type Field = keyof BriefData
type Errors = Partial<Record<Field, string>>

const empty: BriefData = { eventType: '', date: '', guests: '', city: '', budget: '', notes: '' }

const required: { field: Field; message: string }[] = [
  { field: 'eventType', message: 'Pilih jenis acara.' },
  { field: 'date', message: 'Isi tanggal acara, perkiraan juga boleh.' },
  { field: 'guests', message: 'Isi perkiraan jumlah peserta.' },
]

const inputClass =
  'w-full rounded-xl border bg-white px-3 py-3 font-[inherit] text-[15px] font-normal text-ink placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-1'

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
      {children}
      {optional ? <span className="font-normal text-muted"> (opsional)</span> : <span aria-hidden="true"> *</span>}
    </label>
  )
}

/** Form brief: cek kolom wajib, susun pesan, lalu buka WhatsApp di tab baru. */
export function BriefForm() {
  const [data, setData] = useState<BriefData>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLSelectElement | null>>>({})

  // Isi jenis acara dari parameter ?acara= (misalnya dari tombol "Rencanakan event lari").
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('acara')
    const type = slug ? eventSlugs[slug] : undefined
    if (type) setData((d) => ({ ...d, eventType: type }))
  }, [])

  const set = (field: Field) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setData((d) => ({ ...d, [field]: value }))
    if (errors[field] && value.trim()) setErrors((er) => ({ ...er, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    for (const r of required) if (!data[r.field]?.trim()) next[r.field] = r.message
    setErrors(next)
    const first = required.find((r) => next[r.field])
    if (first) {
      refs.current[first.field]?.focus()
      return
    }
    window.open(waLink(buildBriefMessage(data)), '_blank', 'noopener,noreferrer')
  }

  const err = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="m-0 text-[13px] font-medium text-[#B42318]">
        {errors[field]}
      </p>
    ) : null

  const aria = (field: Field) =>
    errors[field] ? { 'aria-invalid': true as const, 'aria-describedby': `${field}-error` } : {}

  const border = (field: Field) => (errors[field] ? 'border-[#B42318]' : 'border-line-strong')

  return (
    <section id="kontak" aria-labelledby="kontak-title" className="bg-surface">
      <div className="wrap section-y grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div data-reveal className="flex flex-col gap-[22px]">
          <span className="text-sm font-semibold text-ink">{briefIntro.label}</span>
          <h2 id="kontak-title" className="m-0 text-[34px] leading-[1.08] font-semibold tracking-[-0.03em] md:text-[48px]">
            {briefIntro.title}
          </h2>
          <p className="m-0 max-w-[440px] text-base leading-[1.6] text-muted">{briefIntro.lead}</p>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[15px]">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center text-ink no-underline hover:underline">
                WhatsApp {site.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="flex min-h-9 items-center text-ink no-underline hover:underline">
                {site.contact.email}
              </a>
            </li>
            <li className="flex min-h-9 items-center text-muted">{site.contact.hours}</li>
          </ul>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          data-reveal
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="grid gap-4 rounded-[24px] bg-white p-5 sm:grid-cols-2 sm:p-8">
          <div className="flex flex-col gap-2">
            <Label htmlFor="eventType">Jenis acara</Label>
            <select
              id="eventType"
              ref={(el) => {
                refs.current.eventType = el
              }}
              value={data.eventType}
              onChange={set('eventType')}
              className={`${inputClass} ${border('eventType')}`}
              {...aria('eventType')}
            >
              <option value="" disabled>
                Pilih jenis acara
              </option>
              {eventTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {err('eventType')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="date">Tanggal acara</Label>
            <input
              id="date"
              type="text"
              ref={(el) => {
                refs.current.date = el
              }}
              placeholder="contoh: 14 Juni 2027"
              value={data.date}
              onChange={set('date')}
              className={`${inputClass} ${border('date')}`}
              {...aria('date')}
            />
            {err('date')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="guests">Perkiraan peserta</Label>
            <input
              id="guests"
              type="text"
              inputMode="numeric"
              ref={(el) => {
                refs.current.guests = el
              }}
              placeholder="contoh: 300"
              value={data.guests}
              onChange={set('guests')}
              className={`${inputClass} ${border('guests')}`}
              {...aria('guests')}
            />
            {err('guests')}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="city" optional>
              Kota
            </Label>
            <input
              id="city"
              type="text"
              placeholder="contoh: Semarang"
              value={data.city}
              onChange={set('city')}
              className={`${inputClass} border-line-strong`}
            />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="budget" optional>
              Kisaran anggaran
            </Label>
            <select id="budget" value={data.budget} onChange={set('budget')} className={`${inputClass} border-line-strong`}>
              <option value="">Pilih kisaran anggaran</option>
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <Label htmlFor="notes" optional>
              Catatan
            </Label>
            <textarea
              id="notes"
              rows={3}
              placeholder="Tujuan acara, venue, kebutuhan khusus"
              value={data.notes}
              onChange={set('notes')}
              className={`${inputClass} resize-none border-line-strong`}
            />
          </div>
          <button
            type="submit"
            className="mt-1 min-h-[52px] cursor-pointer rounded-full border-0 bg-ink px-4 font-[inherit] text-base font-semibold text-white transition-colors hover:bg-ink/85 sm:col-span-2"
          >
            {briefIntro.submit}
          </button>
        </form>
      </div>
    </section>
  )
}
