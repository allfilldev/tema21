import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  label: string
  title: string
  id?: string
  /** Elemen di sisi kanan (paragraf, tombol, filter). */
  aside?: ReactNode
  className?: string
  titleClassName?: string
  /** Muncul saat di-scroll (hanya dipakai di beranda). */
  reveal?: boolean
}

/** Label kecil + H2, dengan slot kanan yang turun ke bawah di layar kecil. */
export function SectionHeading({ label, title, id, aside, className, titleClassName, reveal }: SectionHeadingProps) {
  return (
    <div data-reveal={reveal || undefined} className={cn('flex flex-wrap items-end justify-between gap-6', className)}>
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-ink">{label}</span>
        <h2 id={id} className={cn('h2-section', titleClassName)}>
          {title}
        </h2>
      </div>
      {aside}
    </div>
  )
}
