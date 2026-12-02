'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import type { NavItem } from '@/content/site'

/**
 * Drawer menu di bawah 768 px: Escape dan klik link menutup, scroll halaman dikunci.
 * Saat tertutup drawer tetap di DOM (supaya bisa beranimasi) tapi `inert` dan `visibility: hidden`.
 */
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
        <span aria-hidden="true" className="burger" data-open={open}>
          <span />
          <span />
          <span />
        </span>
      </button>
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="mobile-menu fixed inset-x-0 top-[var(--header-h)] bottom-0 overflow-y-auto bg-hero px-5 pt-4 pb-10"
      >
        <nav aria-label="Menu utama" className="flex flex-col">
          {items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              style={{ '--i': i } as CSSProperties}
              className="menu-item flex min-h-14 items-center border-b border-white/10 text-xl font-medium text-white no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={ctaHref}
          onClick={close}
          style={{ '--i': items.length } as CSSProperties}
          className="menu-item mt-8 flex min-h-[52px] items-center justify-center rounded-full bg-white text-base font-semibold text-ink no-underline"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  )
}
