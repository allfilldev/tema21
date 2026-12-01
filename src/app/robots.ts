import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

export const dynamic = 'force-static'

/** Tema demo dengan brand fiktif: semua crawler ditolak (PRD, pertanyaan terbuka no. 2). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
