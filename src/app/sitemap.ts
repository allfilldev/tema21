import type { MetadataRoute } from 'next'
import { portfolio } from '@/content/portfolio'
import { site } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const paths: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/layanan/race-management', priority: 0.9 },
    { path: '/portofolio', priority: 0.8 },
    { path: '/tentang', priority: 0.6 },
    ...portfolio.map((item) => ({ path: `/portofolio/${item.slug}`, priority: 0.5 })),
  ]
  return paths.map(({ path, priority }) => ({ url: `${site.url}${path}`, lastModified, changeFrequency: 'monthly', priority }))
}
