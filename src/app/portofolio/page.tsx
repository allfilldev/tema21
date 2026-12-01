import type { Metadata } from 'next'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand } from '@/components/CtaBand'
import { portfolio, portfolioIntro } from '@/content/portfolio'
import { hero } from '@/content/site'
import { PortfolioFilter } from '@/sections/PortfolioFilter'

export const metadata: Metadata = {
  title: 'Portofolio',
  description: 'Portofolio Sorai: rapat kerja, gala, konser, lomba lari, dan pameran yang sudah kami tangani di sembilan kota.',
  alternates: { canonical: '/portofolio' },
}

export default function PortfolioPage() {
  const stats = [hero.stats[0], hero.stats[1], hero.stats[3]]
  return (
    <>
      <section className="wrap flex flex-col gap-6 pt-[calc(var(--header-h)+48px)] pb-10">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Portofolio' }]} />
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h1 className="m-0 max-w-[760px] text-[clamp(40px,5vw,64px)] leading-[1.04] font-semibold tracking-[-0.04em]">{portfolioIntro.title}</h1>
          <p className="m-0 max-w-[420px] text-base leading-[1.6] text-muted">{portfolioIntro.lead}</p>
        </div>
        <dl className="m-0 grid grid-cols-2 gap-6 border-y border-line py-7 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="m-0 text-[28px] font-semibold tracking-[-0.03em] md:text-[30px]">{s.value}</dd>
            </div>
          ))}
          <div className="flex flex-col-reverse gap-0.5">
            <dt className="text-sm text-muted">Studi kasus di halaman ini</dt>
            <dd className="m-0 text-[28px] font-semibold tracking-[-0.03em] md:text-[30px]">{portfolio.length}</dd>
          </div>
        </dl>
      </section>

      <section aria-label="Daftar acara" className="wrap flex flex-col gap-8 pb-[72px] md:pb-[104px]">
        <PortfolioFilter items={portfolio} showCount cardHeading="h2" />
      </section>

      <div className="bg-surface">
        <CtaBand
          title="Acara Anda berikutnya di daftar ini?"
          text="Ceritakan jenis acara, tanggal, dan jumlah peserta. Kami balas dengan konsep awal dan estimasi biaya."
          primary={{ label: 'Minta Penawaran', href: '/#kontak' }}
        />
      </div>
    </>
  )
}
