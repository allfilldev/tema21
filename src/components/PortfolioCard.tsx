import Image from 'next/image'
import Link from 'next/link'
import type { PortfolioItem } from '@/content/portfolio'

interface PortfolioCardProps {
  item: PortfolioItem
  sizes?: string
  /** Level heading judul kartu (h3 di bawah H2 section). */
  as?: 'h2' | 'h3'
}

/** Kartu acara 4:3 yang menuju halaman studi kasus. */
export function PortfolioCard({ item, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', as: H = 'h3' }: PortfolioCardProps) {
  return (
    <Link href={`/portofolio/${item.slug}`} className="group flex flex-col gap-4 text-ink no-underline">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-[#E8EAED]">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-medium text-ink">
          {item.category} · {item.city}
        </span>
        <H className="m-0 text-xl leading-[1.25] font-semibold tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4">
          {item.title}
        </H>
        <span className="text-sm text-muted">{item.meta}</span>
      </div>
    </Link>
  )
}
