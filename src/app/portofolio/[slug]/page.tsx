import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand } from '@/components/CtaBand'
import { PortfolioCard } from '@/components/PortfolioCard'
import { getPortfolio, portfolio, relatedPortfolio } from '@/content/portfolio'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const item = getPortfolio(slug)
  if (!item) return {}
  return {
    title: `${item.title}, ${item.city}`,
    description: item.study.headline,
    alternates: { canonical: `/portofolio/${item.slug}` },
  }
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params
  const item = getPortfolio(slug)
  if (!item) notFound()
  const s = item.study
  const related = relatedPortfolio(item.slug)
  const isRace = item.category === 'Lomba lari'

  return (
    <>
      <section className="wrap flex flex-col gap-6 pt-[calc(var(--header-h)+48px)] pb-10">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Portofolio', href: '/portofolio' }, { label: item.title }]} />
        <span className="text-sm font-medium">
          {item.category} · {item.city}
        </span>
        <h1 className="m-0 max-w-[900px] text-[clamp(36px,5vw,64px)] leading-[1.04] font-semibold tracking-[-0.04em]">{s.headline}</h1>
        <dl className="m-0 grid grid-cols-2 gap-6 border-y border-line py-6 text-sm lg:grid-cols-4">
          {[
            ['Klien', s.client],
            ['Waktu', s.duration],
            ['Peserta', s.guests],
            ['Layanan', s.services],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1">
              <dt className="text-muted">{label}</dt>
              <dd className="m-0 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-media sm:aspect-[16/7] md:rounded-[var(--radius-panel)]">
          <Image src={item.image} alt={item.alt} fill priority sizes="(min-width: 1280px) 1160px, 100vw" className="object-cover" />
        </div>
      </div>

      <section className="wrap grid items-start gap-12 py-[72px] md:py-[88px] lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="m-0 text-[26px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-[28px]">Tantangan</h2>
            <p className="m-0 text-[17px] leading-[1.65] text-muted">{s.challenge}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="m-0 text-[26px] leading-[1.2] font-semibold tracking-[-0.02em] md:text-[28px]">Yang kami kerjakan</h2>
            <ul className="m-0 flex list-disc flex-col gap-2.5 pl-5 text-[17px] leading-[1.6] text-muted marker:text-subtle">
              {s.work.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-6 rounded-[24px] bg-surface p-6 sm:p-8">
            <h2 className="m-0 text-[22px] font-semibold">Hasil</h2>
            <dl className="m-0 grid grid-cols-2 gap-6">
              {s.results.map((r) => (
                <div key={r.label} className="flex flex-col-reverse gap-0.5">
                  <dt className="text-sm text-muted">{r.label}</dt>
                  <dd className="m-0 text-[30px] font-semibold tracking-[-0.03em] md:text-4xl">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {s.quote && (
            <figure className="m-0 flex flex-col gap-4 rounded-[24px] border border-line p-6 sm:p-8">
              <svg width="32" height="26" viewBox="0 0 40 32" fill="#15171A" aria-hidden="true">
                <path d="M0 32V18C0 8 5 2 15 0l2 5c-5 2-8 5-8 10h7v17H0zm22 0V18c0-10 5-16 15-18l2 5c-5 2-8 5-8 10h7v17H22z" />
              </svg>
              <blockquote className="m-0 text-[19px] leading-[1.5] font-medium tracking-[-0.01em]">
                <p className="m-0">{s.quote.text}</p>
              </blockquote>
              <figcaption className="text-sm text-muted">{s.quote.role}</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section aria-labelledby="dok-title" className="wrap flex flex-col gap-6 pb-[72px] md:pb-[88px]">
        <h2 id="dok-title" className="m-0 text-[26px] font-semibold tracking-[-0.02em] md:text-[28px]">
          Dokumentasi
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {s.gallery.map((photo) => (
            <li key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-media">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lain-title" className="bg-surface">
        <div className="wrap flex flex-col gap-8 py-[72px] md:py-[88px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="lain-title" className="m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] md:text-4xl">
              Acara lain
            </h2>
            <Link href="/portofolio" className="flex min-h-11 items-center text-[15px] font-semibold text-ink no-underline hover:underline">
              Semua portofolio →
            </Link>
          </div>
          <ul className="m-0 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <PortfolioCard item={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={isRace ? 'Punya rencana lomba lari?' : 'Punya acara serupa?'}
        text={
          isRace
            ? 'Lihat cara kami menyiapkannya dari H-90, atau langsung kirim brief.'
            : 'Ceritakan jenis acara, tanggal, dan jumlah peserta. Kami balas dengan konsep awal dan estimasi biaya.'
        }
        secondary={isRace ? { label: 'Layanan Race Management', href: '/layanan/race-management' } : { label: 'Lihat Portofolio', href: '/portofolio' }}
        primary={{ label: 'Minta Penawaran', href: isRace ? '/?acara=lomba-lari#kontak' : '/#kontak' }}
      />
    </>
  )
}
