import { ArrowIcon } from '@/components/Button'
import { CountUp } from '@/components/CountUp'
import { hero } from '@/content/site'
import { HeroVideo } from './HeroVideo'

export function Hero() {
  return (
    <section id="top" className="on-dark relative flex min-h-[680px] flex-col overflow-hidden bg-hero text-white md:min-h-[840px]">
      {/* Parallax di pembungkus, zoom pembuka di HeroVideo: dua transform di elemen berbeda. */}
      <div className="hero-parallax absolute inset-0">
        <HeroVideo video={hero.video} poster={hero.poster} alt={hero.posterAlt} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--overlay)]" />

      <div className="hero-in hero-drift wrap relative flex flex-col gap-6 pt-[calc(var(--header-h)+56px)] md:gap-7 md:pt-[calc(var(--header-h)+112px)]">
        <span className="flex items-center gap-2 self-start rounded-full bg-white/10 px-3.5 py-[7px] text-[13px] text-[#E2E4E8]">
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-white" />
          {hero.chip}
        </span>
        <h1 className="m-0 max-w-[820px] text-[clamp(44px,6vw,80px)] leading-[1.03] font-semibold tracking-[-0.04em]">
          {hero.title}
        </h1>
        <p className="m-0 max-w-[560px] text-[17px] leading-[1.6] text-[#D0D3D8] md:text-lg">{hero.lead}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#kontak"
            className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-[26px] text-base font-semibold text-ink no-underline transition-colors hover:bg-white/85"
          >
            Minta Penawaran <ArrowIcon />
          </a>
          <a
            href="#portofolio"
            className="inline-flex min-h-[52px] items-center rounded-full border border-white/35 px-[26px] text-base font-medium text-white no-underline transition-colors hover:bg-white/10"
          >
            Lihat Portofolio
          </a>
        </div>
      </div>

      <div className="hero-in-late relative mt-auto pt-14 md:pt-[72px]">
        <div className="border-t border-white/[0.14] bg-[rgb(12_13_15/0.5)]">
          <dl className="wrap m-0 grid grid-cols-2 gap-6 py-6 md:grid-cols-4 md:py-7">
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-0.5">
                <dt className="text-sm text-[#B4B8BF]">{s.label}</dt>
                <dd className="m-0 text-[28px] font-semibold tracking-[-0.03em] md:text-[34px]">
                  <CountUp value={s.value} delay={600} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
