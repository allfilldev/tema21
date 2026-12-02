import type { FaqItem } from '@/content/faq'
import { cn } from '@/lib/cn'

/**
 * Daftar FAQ dengan <details> bawaan browser, item pertama terbuka.
 * `animated` (beranda): item muncul bergantian, ikon berputar, jawaban membuka halus (globals.css).
 */
export function FaqList({ items, animated }: { items: FaqItem[]; animated?: boolean }) {
  return (
    <div data-reveal-stagger={animated || undefined} className={cn('flex flex-col border-t border-line', animated && 'faq-anim')}>
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className="border-b border-line">
          <summary className="flex min-h-11 items-center justify-between gap-4 py-[22px] text-[17px] font-semibold">
            {item.q}
            {animated ? (
              <span aria-hidden="true" className="faq-icon text-ink" />
            ) : (
              <span aria-hidden="true" className="text-xl leading-none font-normal text-ink">
                <span className="faq-plus">+</span>
                <span className="faq-minus">−</span>
              </span>
            )}
          </summary>
          <p className="faq-answer m-0 -mt-2 pb-[22px] text-[15px] leading-[1.6] text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
