import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { RevealObserver } from '@/components/RevealObserver'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { site } from '@/content/site'
import { geist } from '@/fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s · Sorai (Tema Demo)' },
  description: site.description,
  alternates: { canonical: '/' },
  // Brand fiktif dengan kontak asli All Fill Dev: tidak diindeks (keputusan PRD).
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: site.name,
    title: { default: site.title, template: '%s · Sorai (Tema Demo)' },
    description: site.description,
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
}

export const viewport: Viewport = {
  themeColor: '#0F1012',
}

/**
 * Dipasang sebelum paint: menandai bahwa JS aktif sehingga CSS boleh menyembunyikan elemen
 * `data-reveal` sampai masuk layar. Kalau RevealObserver tidak jalan dalam 3,5 detik
 * (JS gagal dimuat), tanda dicabut dan semua konten tampil.
 */
const motionScript =
  "(function(){var d=document.documentElement;d.dataset.motion='on';setTimeout(function(){if(!window.__revealReady)delete d.dataset.motion},3500)})()"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-white px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke konten
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ShowcaseCTA />
        <RevealObserver />
      </body>
    </html>
  )
}
