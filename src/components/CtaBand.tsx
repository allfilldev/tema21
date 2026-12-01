import Link from 'next/link'
import { ArrowIcon } from './Button'

interface CtaLink {
  label: string
  href: string
}

interface CtaBandProps {
  title: string
  text: string
  primary: CtaLink
  secondary?: CtaLink
}

/**
 * Link dengan query (misalnya `/?acara=lomba-lari#kontak`) memakai <a> biasa supaya beranda
 * dimuat ulang dan BriefForm membaca parameter `acara` saat mount.
 */
function CtaLinkEl({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.includes('?') ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

/** Panel gelap di akhir halaman dengan satu atau dua tombol. */
export function CtaBand({ title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="wrap section-y">
      <div className="on-dark flex flex-wrap items-center justify-between gap-8 rounded-[24px] bg-hero px-6 py-12 text-white sm:px-14 sm:py-16 md:rounded-[var(--radius-panel)]">
        <div className="flex max-w-[620px] flex-col gap-3">
          <h2 className="m-0 text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] md:text-[40px]">{title}</h2>
          <p className="m-0 text-base leading-[1.6] text-[#C8CBD1]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {secondary && (
            <CtaLinkEl
              href={secondary.href}
              className="inline-flex min-h-[52px] items-center rounded-full border border-white/35 px-[26px] text-base font-medium text-white no-underline transition-colors hover:bg-white/10"
            >
              {secondary.label}
            </CtaLinkEl>
          )}
          <CtaLinkEl
            href={primary.href}
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white px-[26px] text-base font-semibold text-ink no-underline transition-colors hover:bg-white/85"
          >
            {primary.label} <ArrowIcon />
          </CtaLinkEl>
        </div>
      </div>
    </section>
  )
}
