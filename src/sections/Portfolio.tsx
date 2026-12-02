import Link from 'next/link'
import { portfolio, portfolioIntro } from '@/content/portfolio'
import { PortfolioFilter } from './PortfolioFilter'

/** Beranda: 6 acara pilihan, kartu menuju studi kasus, tombol ke daftar lengkap. */
export function Portfolio() {
  return (
    <section id="portofolio" aria-labelledby="portofolio-title" className="wrap section-y flex flex-col gap-8">
      <PortfolioFilter
        animated
        items={portfolio.filter((item) => item.home)}
        heading={
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold text-ink">{portfolioIntro.label}</span>
            <h2 id="portofolio-title" className="h2-section">
              {portfolioIntro.title}
            </h2>
          </div>
        }
      />
      <Link
        href="/portofolio"
        className="inline-flex min-h-12 items-center self-center rounded-full border border-ink px-6 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white"
      >
        Lihat semua portofolio
      </Link>
    </section>
  )
}
