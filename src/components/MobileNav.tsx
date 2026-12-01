'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { NavItem } from '@/content/site'

/** Drawer menu di bawah 768 px: Escape dan klik link menutup, scroll halaman dikunci. */
export function MobileNav({ items, ctaLabel, ctaHref }: { items: NavItem[]; ctaLabel: string; ctaHref: string }) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const header = buttonRef.current?.closest('header')
    header?.setAttribute('data-open', String(open))
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-h)] bottom-0 overflow-y-auto bg-hero px-5 pt-4 pb-10"
      >
        <nav aria-label="Menu utama" className="flex flex-col">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="flex min-h-14 items-center border-b border-white/10 text-xl font-medium text-white no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={ctaHref}
          onClick={close}
          className="mt-8 flex min-h-[52px] items-center justify-center rounded-full bg-white text-base font-semibold text-ink no-underline"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}
