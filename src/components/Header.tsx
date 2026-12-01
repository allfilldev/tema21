import Link from 'next/link'
import { nav } from '@/content/site'
import { Brand } from './Brand'
import { HeaderShell } from './HeaderShell'
import { MobileNav } from './MobileNav'
import { NavLinks } from './NavLinks'

const CTA = { label: 'Minta Penawaran', href: '/#kontak' }

export function Header() {
  return (
    <HeaderShell>
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="Sorai, ke beranda" className="no-underline">
          <Brand tone="light" />
        </Link>
        <NavLinks items={nav} />
        <Link
          href={CTA.href}
          className="hidden min-h-11 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-white/85 md:flex"
        >
          {CTA.label}
        </Link>
        <MobileNav items={nav} ctaLabel={CTA.label} ctaHref={CTA.href} />
      </div>
    </HeaderShell>
  )
}
