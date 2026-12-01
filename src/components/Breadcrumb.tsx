import Link from 'next/link'
import { cn } from '@/lib/cn'

export interface Crumb {
  label: string
  href?: string
}

/** Breadcrumb sederhana. Item terakhir tanpa href dan diberi `aria-current`. */
export function Breadcrumb({ items, tone = 'light' }: { items: Crumb[]; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn('m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[13px]', dark ? 'text-[#9A9EA6]' : 'text-muted')}>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={cn('no-underline hover:underline', dark ? 'text-[#C8CBD1]' : 'text-muted')}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white' : 'text-ink'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
