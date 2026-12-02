import Link from 'next/link'
import { ArrowIcon } from '@/components/Button'
import { SectionHeading } from '@/components/SectionHeading'
import { services, servicesIntro } from '@/content/services'

export function Services() {
  return (
    <section id="layanan" aria-labelledby="layanan-title" className="wrap section-y flex flex-col gap-10">
      <SectionHeading
        reveal
        id="layanan-title"
        label={servicesIntro.label}
        title={servicesIntro.title}
        titleClassName="max-w-[620px]"
        aside={<p className="m-0 max-w-[400px] text-base leading-[1.6] text-muted">{servicesIntro.lead}</p>}
      />
      <ol data-reveal-stagger className="m-0 list-none border-t border-ink p-0">
        {services.map((s, i) => {
          const row = (
            <>
              <span className="self-start pt-1 text-[15px] font-medium text-subtle md:self-center md:pt-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="m-0 flex flex-wrap items-center gap-3 text-[21px] leading-[1.25] font-semibold tracking-[-0.02em] md:text-2xl">
                {s.name}
                {s.featured && (
                  <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold tracking-normal text-ink">Unggulan</span>
                )}
              </h3>
              <p className="col-start-2 m-0 text-[15px] leading-[1.6] text-muted md:col-start-auto">{s.description}</p>
              {s.href ? <ArrowIcon size={24} className="hidden text-ink md:block" /> : <span aria-hidden="true" className="hidden md:block" />}
            </>
          )
          const cls =
            'group grid grid-cols-[36px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-line px-0 py-6 text-ink no-underline transition-colors hover:bg-surface md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.2fr)_32px] md:gap-6 md:px-3 md:py-[26px]'
          return (
            <li key={s.name}>
              {s.href ? (
                <Link href={s.href} className={cls}>
                  {row}
                </Link>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
