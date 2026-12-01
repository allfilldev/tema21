'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { NavItem } from '@/content/site'
import { cn } from '@/lib/cn'

/** Menu desktop. Link halaman ditandai aktif (`aria-current`) sesuai route. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Menu utama" className="hidden items-center gap-[30px] text-[15px] font-medium md:flex">
      {items.map((item) => {
        const active = !item.href.includes('#') && pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-11 items-center border-b-2 no-underline transition-colors hover:text-white',
              active ? 'border-white text-white' : 'border-transparent text-[#C8CBD1]',
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
