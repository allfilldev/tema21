'use client'

import { useEffect, useRef } from 'react'

// Angka di awal, boleh dengan titik ribuan, lalu akhiran kosong, "+", atau satuan berspasi ("3 hari").
const PATTERN = /^(\d{1,3}(?:\.\d{3})+|\d+)(\+?|\s.*)$/

interface CountUpProps {
  value: string
  /** Jeda sebelum mulai menghitung (ms), misalnya menunggu animasi masuk hero. */
  delay?: number
  duration?: number
}

/**
 * Angka yang menghitung naik sekali saat terlihat. HTML server tetap berisi nilai akhir
 * (SEO, tanpa JS, reduced motion). Pembaca layar membaca salinan `sr-only` yang tidak ikut bergerak.
 * Nilai yang bukan angka murni ("H+1", "5K sampai 21K") tampil apa adanya.
 */
export function CountUp({ value, delay = 0, duration = 1800 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const m = PATTERN.exec(value)
    if (!el || !m) return
    const [, num, suffix] = m
    const target = Number(num.replace(/\./g, ''))
    if (target < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Angka sudah terlihat cukup lama sebelum hydrate (koneksi lambat): jangan direset ke nol.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0 && performance.now() > 1500) return

    const grouped = num.includes('.')
    const format = (n: number) => (grouped ? n.toLocaleString('id-ID') : String(n)) + suffix
    el.textContent = format(0)

    let raf = 0
    let timer = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 4)
        el.textContent = format(Math.round(target * eased))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        timer = window.setTimeout(run, delay)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      el.textContent = value
    }
  }, [value, delay, duration])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </>
  )
}
