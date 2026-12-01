import type { Metadata } from 'next'
import Image from 'next/image'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand } from '@/components/CtaBand'
import { SectionHeading } from '@/components/SectionHeading'
import { aboutHero, principles, team } from '@/content/about'
import { hero, process, site } from '@/content/site'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Tentang Sorai: tim event dan MICE dari Semarang, satu project manager untuk setiap acara, bekerja di sembilan kota.',
  alternates: { canonical: '/tentang' },
}

export default function AboutPage() {
  const c = site.contact
  return (
    <>
      <section className="wrap flex flex-col gap-6 pt-[calc(var(--header-h)+48px)] pb-14">
        <Breadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Tentang' }]} />
        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-12">
          <h1 className="m-0 text-[clamp(40px,5vw,64px)] leading-[1.04] font-semibold tracking-[-0.04em]">{aboutHero.title}</h1>
          <p className="m-0 text-[17px] leading-[1.6] text-muted md:text-lg">{aboutHero.lead}</p>
        </div>
      </section>

      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-media sm:aspect-[16/7] md:rounded-[var(--radius-panel)]">
          <Image src={aboutHero.image} alt={aboutHero.alt} fill priority sizes="(min-width: 1280px) 1160px, 100vw" className="object-cover" />
        </div>
      </div>

      <section aria-label="Angka" className="wrap pt-14">
        <dl className="m-0 grid grid-cols-2 gap-6 border-y border-line py-7 md:grid-cols-4">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="m-0 text-[30px] font-semibold tracking-[-0.03em] md:text-[34px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="prinsip-title" className="wrap section-y flex flex-col gap-10">
        <SectionHeading id="prinsip-title" label="Cara kami bekerja" title="Tiga hal yang kami jaga di setiap acara." titleClassName="max-w-[640px]" />
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {principles.map((pr, i) => (
            <li key={pr.title} className="flex flex-col gap-3.5 rounded-[var(--radius-card)] bg-surface p-8">
              <span className="text-[15px] font-semibold text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="m-0 text-[22px] font-semibold tracking-[-0.02em]">{pr.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-muted">{pr.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="tim-title" className="bg-surface">
        <div className="wrap section-y flex flex-col gap-10">
          <SectionHeading
            id="tim-title"
            label="Tim inti"
            title="Orang yang memegang acara Anda."
            aside={<p className="m-0 max-w-[400px] text-base leading-[1.6] text-muted">Di hari H, tim inti dibantu kru lapangan, operator alat, dan relawan sesuai skala acara.</p>}
          />
          <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:gap-6 lg:grid-cols-4">
            {team.map((t) => (
              <li key={t.role} className="flex flex-col gap-3.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-media">
                  <Image src={t.image} alt={t.alt} fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="m-0 text-base font-semibold sm:text-lg">{t.role}</h3>
                  <p className="m-0 text-sm text-muted">{t.scope}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="alur-title" className="wrap section-y flex flex-col gap-10">
        <SectionHeading id="alur-title" label="Alur kerja" title={process.title} />
        <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <li key={step.title} className={cn('flex flex-col gap-3 border-t-2 pt-5', i === 0 ? 'border-ink' : 'border-line')}>
              <span className={cn('text-[15px] font-semibold', i === 0 ? 'text-ink' : 'text-subtle')}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="m-0 text-[19px] font-semibold">{step.title}</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="kantor-title" className="bg-surface">
        <div className="wrap section-y grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <span className="text-sm font-semibold text-ink">Kantor dan jangkauan</span>
            <h2 id="kantor-title" className="h2-section">
              Berkantor di Semarang, bekerja di sembilan kota.
            </h2>
            <p className="m-0 text-base leading-[1.6] text-muted">{site.cities}. Untuk kota lain, tanyakan dulu jadwal tim kami.</p>
            <div className="flex flex-col gap-2 text-[15px]">
              <span>{c.address}</span>
              <span className="text-muted">{c.hours}</span>
            </div>
            <a
              href={c.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center self-start rounded-full border border-ink px-[22px] text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white"
            >
              Buka di Google Maps
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-media">
            <iframe
              title="Peta lokasi kantor Sorai di Banyumanik, Semarang"
              src={c.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Kenalan dulu lewat satu brief."
        text="Kirim jenis acara, tanggal, dan jumlah peserta. Project manager kami yang membalas."
        secondary={{ label: 'Lihat Portofolio', href: '/portofolio' }}
        primary={{ label: 'Minta Penawaran', href: '/#kontak' }}
      />
    </>
  )
}
