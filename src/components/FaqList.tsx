import type { FaqItem } from '@/content/faq'

/** Daftar FAQ dengan <details> bawaan browser, item pertama terbuka. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="flex flex-col border-t border-line">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className="border-b border-line">
          <summary className="flex min-h-11 items-center justify-between gap-4 py-[22px] text-[17px] font-semibold">
            {item.q}
            <span aria-hidden="true" className="text-xl leading-none font-normal text-ink">
              <span className="faq-plus">+</span>
              <span className="faq-minus">−</span>
            </span>
          </summary>
          <p className="m-0 -mt-2 pb-[22px] text-[15px] leading-[1.6] text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
