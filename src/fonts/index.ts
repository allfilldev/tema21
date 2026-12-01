import localFont from 'next/font/local'

/** Geist self-host, tiga bobot sesuai PRD. Tidak memanggil Google Fonts saat runtime. */
export const geist = localFont({
  src: [
    { path: './Geist-Regular.woff2', weight: '400', style: 'normal' },
    { path: './Geist-Medium.woff2', weight: '500', style: 'normal' },
    { path: './Geist-SemiBold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-geist',
  display: 'swap',
  // Tidak di-preload supaya bandwidth awal dipakai CSS, JS, dan poster hero. Fallback
  // disesuaikan metriknya oleh next/font, jadi pergantian font tidak menggeser layout.
  preload: false,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})
