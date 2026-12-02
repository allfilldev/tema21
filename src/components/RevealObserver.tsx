'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    __revealReady?: boolean
  }
}

const SELECTOR = '[data-reveal]:not([data-reveal-ready]),[data-reveal-stagger]:not([data-reveal-ready])'
/** Batas jeda bertahap: anak ke-9 dan seterusnya muncul bersamaan supaya daftar panjang tidak lambat. */
const MAX_STAGGER = 8

/**
 * Satu observer untuk seluruh situs. Elemen bertanda `data-reveal` (atau anak dari
 * `data-reveal-stagger`) disembunyikan oleh CSS, lalu diberi `data-revealed` saat masuk layar.
 * Gerak sepenuhnya di CSS (`globals.css`). Elemen baru (pindah halaman, filter portofolio)
 * terdaftar otomatis lewat MutationObserver.
 *
 * Status `data-motion="on"` di <html> dipasang skrip inline di layout. Kalau komponen ini
 * tidak sempat jalan, skrip itu mencabut status tersebut sehingga semua konten tetap tampil.
 */
export function RevealObserver() {
  useEffect(() => {
    window.__revealReady = true
    if (document.documentElement.dataset.motion !== 'on') return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-revealed', '')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        el.setAttribute('data-reveal-ready', '')
        if (el.hasAttribute('data-reveal-stagger')) {
          Array.from(el.children).forEach((child, i) => {
            ;(child as HTMLElement).style.setProperty('--i', String(Math.min(i, MAX_STAGGER)))
          })
        }
        // Sudah terlewat di atas layar (misalnya lompat ke #kontak): tampilkan tanpa menunggu.
        if (el.getBoundingClientRect().bottom < 0) el.setAttribute('data-revealed', '')
        else io.observe(el)
      })
    }

    let frame = 0
    const mo = new MutationObserver(() => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        scan()
      })
    })

    scan()
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
