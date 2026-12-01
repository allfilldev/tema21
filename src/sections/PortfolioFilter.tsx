'use client'

import { useState, type ReactNode } from 'react'
import { PortfolioCard } from '@/components/PortfolioCard'
import { categories, type PortfolioItem } from '@/content/portfolio'
import { cn } from '@/lib/cn'

type Filter = (typeof categories)[number]

interface PortfolioFilterProps {
  items: PortfolioItem[]
  /** Judul section di kiri chip (beranda). Kosong di halaman /portofolio. */
  heading?: ReactNode
  /** Tampilkan jumlah acara yang sedang terlihat. */
  showCount?: boolean
  /** Level heading judul kartu. */
  cardHeading?: 'h2' | 'h3'
}

/** Chip filter + grid kartu. Kategori aktif di state, kartu disaring tanpa reload. */
export function PortfolioFilter({ items, heading, showCount, cardHeading = 'h3' }: PortfolioFilterProps) {
  const [active, setActive] = useState<Filter>('Semua')
  const shown = active === 'Semua' ? items : items.filter((item) => item.category === active)
  const available = categories.filter((cat) => cat === 'Semua' || items.some((item) => item.category === cat))

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2">
          {available.map((cat) => {
            const on = cat === active
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(cat)}
                className={cn(
                  'min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors',
                  on ? 'border border-ink bg-ink text-white' : 'border border-line-strong bg-white text-ink hover:border-ink',
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>
        {showCount && (
          <p aria-live="polite" className="m-0 text-sm text-muted">
            Menampilkan {shown.length} acara
          </p>
        )}
      </div>
      <ul className="m-0 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => (
          <li key={item.slug}>
            <PortfolioCard item={item} as={cardHeading} />
          </li>
        ))}
      </ul>
    </>
  )
}
