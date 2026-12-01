import { nav, site } from '@/content/site'
import { Brand } from './Brand'

export function Footer() {
  const c = site.contact
  return (
    <footer className="bg-surface">
      <div className="wrap flex flex-col gap-12 pt-[72px] pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Brand tone="dark" withTagline={false} />
            <p className="m-0 text-sm leading-[1.6] text-muted">{site.footerDescription}</p>
          </div>
          <nav aria-label="Menu footer" className="flex flex-col gap-1 text-sm">
            <span className="mb-2 font-semibold">Menu</span>
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="flex min-h-8 items-center text-muted no-underline hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3 text-sm">
            <span className="font-semibold">Kota layanan</span>
            <span className="leading-[1.7] text-muted">{site.cities}</span>
          </div>
          <div className="flex flex-col gap-3 text-sm leading-[1.5] text-muted">
            <span className="font-semibold text-ink">Kantor</span>
            <span>{c.address}</span>
            <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-8 items-center text-muted underline-offset-4 hover:text-ink hover:underline">
              Buka di Google Maps
            </a>
            <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-8 items-center text-muted underline-offset-4 hover:text-ink hover:underline">
              Instagram {c.instagram}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line-strong pt-6 text-[13px] text-muted">
          <span>
            © 2026 {site.name}. Tema demo oleh{' '}
            <a href={site.studio.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
              {site.studio.name}
            </a>
            .
          </span>
          <span>Semua nama dan angka di halaman ini adalah contoh.</span>
        </div>
      </div>
    </footer>
  )
}
