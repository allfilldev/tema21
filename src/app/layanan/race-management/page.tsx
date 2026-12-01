import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumb } from '@/components/Breadcrumb'
import { ArrowIcon } from '@/components/Button'
import { CtaBand } from '@/components/CtaBand'
import { FaqList } from '@/components/FaqList'
import { ScopeIconBox } from '@/components/icons'
import { SectionHeading } from '@/components/SectionHeading'
import { getPortfolio } from '@/content/portfolio'
import { raceFaq, raceFormats, raceHero, raceScopes, raceTimeline } from '@/content/race'
import { cn } from '@/lib/cn'

const BRIEF = '/?acara=lomba-lari#kontak'

export const metadata: Metadata = {
  title: 'Race Management',
  description: 'Race Management Sorai: rute, perizinan, registrasi, race pack, water station, medis, dan timing untuk fun run 5K sampai half marathon.',
  alternates: { canonical: '/layanan/race-management' },
}

export default function RaceManagementPage() {
  const study = getPortfolio('fun-run-10k-bank-daerah-magelang')!

  return (
    <>
      {/* HERO */}
      <section className="on-dark bg-hero text-white">
        <div className="wrap grid items-center gap-12 pt-[calc(var(--header-h)+40px)] pb-16 lg:grid-cols-2 lg:gap-14 lg:pb-[88px]">
          <div className="flex flex-col gap-6">
            <Breadcrumb tone="dark" items={[{ label: 'Beranda', href: '/' }, { label: 'Layanan', href: '/#layanan' }, { label: 'Race Management' }]} />
            <span className="self-start rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-ink">{raceHero.badge}</span>
            <h1 className="m-0 text-[clamp(40px,5vw,68px)] leading-[1.04] font-semibold tracking-[-0.04em]">{raceHero.title}</h1>
            <p className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-[#D0D3D8] md:text-lg">{raceHero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <a href={BRIEF} className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-[26px] text-base font-semibold text-ink no-underline transition-colors hover:bg-white/85">
                Rencanakan event lari <ArrowIcon />
              </a>
              <a href="#timeline" className="inline-flex min-h-[52px] items-center rounded-full border border-white/35 px-[26px] text-base font-medium text-white no-underline transition-colors hover:bg-white/10">
                Lihat timeline H-90
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] max-h-[600px] overflow-hidden rounded-[24px] bg-[#1C1E22] md:rounded-[var(--radius-panel)]">
            <Image src={raceHero.image} alt={raceHero.alt} fill priority sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
            <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-2xl bg-white px-5 py-4 text-ink">
              <span className="text-[32px] font-semibold tracking-[-0.03em]">5.000</span>
              <span className="flex flex-col text-[13px] leading-[1.4] text-muted">
                <span className="font-semibold text-ink">peserta</span>Fun Run 10K, Magelang
              </span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/12">
          <dl className="wrap m-0 grid grid-cols-2 gap-6 py-7 lg:grid-cols-4">
            {raceHero.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-0.5">
                <dt className="text-sm text-[#B4B8BF]">{s.label}</dt>
                <dd className="m-0 text-2xl font-semibold tracking-[-0.03em] md:text-[30px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FORMAT LOMBA */}
      <section aria-labelledby="format-title" className="wrap section-y flex flex-col gap-10">
        <SectionHeading
          id="format-title"
          label="Format lomba"
          title="Pilih format, kami siapkan sisanya."
          titleClassName="max-w-[620px]"
          aside={<p className="m-0 max-w-[420px] text-base leading-[1.6] text-muted">Waktu persiapan di bawah adalah perkiraan. Rute di jalan raya kota besar biasanya butuh izin lebih lama.</p>}
        />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {raceFormats.map((f) => (
            <li key={f.name} className={cn('flex flex-col gap-3.5 rounded-[var(--radius-card)] border p-7', f.highlight ? 'border-ink' : 'border-line')}>
              <span className="flex items-center justify-between text-[13px] font-semibold text-muted">
                {f.tag}
                {f.highlight && <span className="rounded-full bg-tint px-2.5 py-1 text-ink">{f.highlight}</span>}
              </span>
              <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{f.name}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-muted">{f.text}</p>
              <div className="mt-auto flex flex-col gap-1.5 border-t border-line pt-4 text-sm">
                <span>{f.guests}</span>
                <span className="text-muted">{f.prep}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* CAKUPAN */}
      <section aria-labelledby="cakupan-title" className="bg-surface">
        <div className="wrap section-y flex flex-col gap-10">
          <SectionHeading id="cakupan-title" label="Cakupan layanan" title="Semua yang membuat lomba aman dan tepat waktu." titleClassName="max-w-[680px]" />
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
            {raceScopes.map((s) => (
              <li key={s.title} className="flex flex-col gap-3.5 rounded-[var(--radius-card)] bg-white p-7">
                <ScopeIconBox icon={s.icon} size={44} />
                <h3 className="m-0 text-xl font-semibold">{s.title}</h3>
                <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-[1.5] text-muted marker:text-subtle">
                  {s.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TIMELINE */}
      <section id="timeline" aria-labelledby="timeline-title" className="wrap section-y grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        <div className="flex flex-col gap-4 lg:sticky lg:top-[calc(var(--header-h)+32px)]">
          <span className="text-sm font-semibold text-ink">Timeline</span>
          <h2 id="timeline-title" className="h2-section">
            H-90 sampai H+1, untuk half marathon.
          </h2>
          <p className="m-0 text-base leading-[1.6] text-muted">Fun run 5K bisa dimulai dari H-45. Urutannya sama, jaraknya dipadatkan.</p>
          <a href={BRIEF} className="mt-2 inline-flex min-h-12 items-center self-start rounded-full bg-ink px-[22px] text-[15px] font-semibold text-white no-underline transition-colors hover:bg-ink/85">
            Konsultasi jadwal lomba
          </a>
        </div>
        <ol className="m-0 flex list-none flex-col border-b border-line p-0">
          {raceTimeline.map((m, i) => (
            <li
              key={m.when}
              className={cn(
                'grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-t py-[22px] sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-5',
                i === 0 ? 'border-ink' : 'border-line',
                m.highlight && "-mx-3 rounded-xl bg-surface px-3 sm:-mx-4 sm:px-4",
              )}
            >
              <span className="text-lg font-semibold tracking-[-0.02em]">{m.when}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 text-lg font-semibold">{m.title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-muted">{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* STUDI KASUS */}
      <section aria-labelledby="studi-title" className="bg-surface">
        <div className="wrap section-y flex flex-col gap-8">
          <SectionHeading
            id="studi-title"
            label="Studi kasus"
            title="Lomba lari yang sudah kami tangani."
            aside={
              <Link href="/portofolio" className="flex min-h-11 items-center text-[15px] font-semibold text-ink no-underline hover:underline">
                Lihat semua portofolio →
              </Link>
            }
          />
          <Link
            href={`/portofolio/${study.slug}`}
            className="group grid overflow-hidden rounded-[24px] bg-white text-ink no-underline md:rounded-[var(--radius-panel)] lg:grid-cols-2"
          >
            <div className="relative min-h-[300px] bg-media sm:min-h-[380px]">
              <Image src={study.image} alt={study.alt} fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-[18px] p-6 sm:p-12">
              <span className="text-[13px] font-medium">
                {study.category} · {study.city}
              </span>
              <h3 className="m-0 text-[28px] leading-[1.15] font-semibold tracking-[-0.03em] md:text-[32px]">{study.title}</h3>
              <p className="m-0 text-base leading-[1.6] text-muted">
                Rute melewati jalan desa dan kawasan candi, ditutup sebagian selama empat jam. Semua peserta finish sebelum cut-off.
              </p>
              <dl className="m-0 grid grid-cols-3 gap-4 border-t border-line pt-[18px]">
                {[
                  ['5.000', 'peserta'],
                  ['6', 'water station'],
                  ['120', 'marshal'],
                ].map(([v, l]) => (
                  <div key={l} className="flex flex-col-reverse">
                    <dt className="text-[13px] text-muted">{l}</dt>
                    <dd className="m-0 text-2xl font-semibold tracking-[-0.02em]">{v}</dd>
                  </div>
                ))}
              </dl>
              <span className="text-[15px] font-semibold group-hover:underline">Baca studi kasus →</span>
            </div>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-race-title" className="wrap section-y grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold text-ink">FAQ lomba lari</span>
          <h2 id="faq-race-title" className="h2-section">
            Yang sering ditanyakan panitia.
          </h2>
        </div>
        <FaqList items={raceFaq} />
      </section>

      <CtaBand
        title="Rencanakan lomba lari Anda."
        text="Kirim tanggal, jarak, dan perkiraan peserta. Kami balas dengan rancangan timeline dan estimasi biaya."
        primary={{ label: 'Kirim brief via WhatsApp', href: BRIEF }}
      />
    </>
  )
}
