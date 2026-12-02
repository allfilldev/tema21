'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

interface HeroVideoProps {
  video: string
  poster: string
  alt: string
}

/**
 * Poster selalu dirender lewat next/image (priority). Video dipasang di atasnya setelah
 * halaman selesai dimuat, dan hanya kalau `prefers-reduced-motion` tidak aktif.
 * Atribut `poster` di <video> sengaja tidak dipakai: gambar next/image di bawahnya sudah jadi poster.
 */
export function HeroVideo({ video, poster, alt }: HeroVideoProps) {
  const [playVideo, setPlayVideo] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let ready = false
    const update = () => setPlayVideo(ready && !mq.matches)
    // Video (2,5 MB) baru dipasang setelah halaman selesai dimuat dan browser idle,
    // supaya tidak berebut bandwidth dengan font, CSS, dan JS di awal (LCP).
    let idleId: number | undefined
    const start = () => {
      const run = () => {
        ready = true
        update()
      }
      if (typeof window.requestIdleCallback === 'function') idleId = window.requestIdleCallback(run, { timeout: 2000 })
      else idleId = globalThis.setTimeout(run, 200) as unknown as number
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    mq.addEventListener('change', update)
    return () => {
      window.removeEventListener('load', start)
      mq.removeEventListener('change', update)
      if (idleId !== undefined) {
        if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId)
        else globalThis.clearTimeout(idleId)
      }
    }
  }, [])

  return (
    <div aria-hidden="true" className="hero-zoom absolute inset-0">
      <Image src={poster} alt={alt} fill priority sizes="100vw" className="object-cover" />
      {playVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  )
}
