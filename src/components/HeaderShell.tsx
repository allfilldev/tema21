'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'

/**
 * Bungkus header. Di beranda header transparan di atas hero dan menjadi gelap setelah
 * scroll 80 px. Di halaman lain (tanpa hero video) header langsung gelap.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      data-scrolled={scrolled || pathname !== '/'}
      className="site-header on-dark fixed inset-x-0 top-0 z-40 text-white"
    >
      {children}
    </header>
  )
}
