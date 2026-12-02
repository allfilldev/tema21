import Image from 'next/image'
import Link from 'next/link'
import { CountUp } from '@/components/CountUp'
import { ScopeIconBox } from '@/components/icons'
import { featured } from '@/content/services'

export function FeaturedService() {
  return (
    <section aria-labelledby="unggulan-title" className="bg-surface">
      <div className="wrap section-y">
        <div data-reveal className="grid overflow-hidden rounded-[24px] bg-white md:rounded-[var(--radius-panel)] lg:grid-cols-2">
          <div data-reveal="image" className="relative min-h-[380px] overflow-hidden bg-media sm:min-h-[460px]">
            <Image
              src={featured.image}
              alt={featured.alt}
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-4 rounded-2xl bg-white px-5 py-4">
              <span className="text-[32px] font-semibold tracking-[-0.03em]">
                <CountUp value={featured.stat.value} delay={300} />
              </span>
              <span className="flex flex-col text-[13px] leading-[1.4] text-muted">
                <span className="font-semibold text-ink">{featured.stat.unit}</span>
                {featured.stat.caption}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-5 p-6 sm:p-10 lg:p-14">
            <span className="self-start rounded-full bg-tint px-3 py-1.5 text-[13px] font-semibold text-ink">{featured.badge}</span>
            <h2 id="unggulan-title" className="m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[40px]">
              {featured.title}
            </h2>
            <p className="m-0 text-base leading-[1.6] text-muted">{featured.lead}</p>
            <ul data-reveal-stagger className="m-0 mt-3 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2">
              {featured.scopes.map((s) => (
                <li key={s.title} className="flex flex-col gap-2.5">
                  <ScopeIconBox icon={s.icon} />
                  <h3 className="m-0 text-base font-semibold">{s.title}</h3>
                  <p className="m-0 text-sm leading-[1.5] text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={featured.cta.href}
                className="inline-flex min-h-12 items-center rounded-full bg-ink px-[22px] text-[15px] font-semibold text-white no-underline transition-colors hover:bg-ink/85"
              >
                {featured.cta.label}
              </a>
              <Link
                href={featured.detail.href}
                className="inline-flex min-h-12 items-center rounded-full border border-ink px-[22px] text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white"
              >
                {featured.detail.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
