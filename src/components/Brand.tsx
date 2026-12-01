import { site } from '@/content/site'
import { Logo } from './Logo'

/** Logo All Fill Dev + nama Sorai. Warna mengikuti konteks lewat `currentColor`. */
export function Brand({ tone = 'light', withTagline = true }: { tone?: 'light' | 'dark'; withTagline?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Logo className={tone === 'light' ? 'h-[35px] w-[50px] text-logo-light' : 'h-[35px] w-[50px] text-logo'} />
      <span className="flex flex-col leading-[1.15]">
        <span className={`text-[21px] font-semibold tracking-[-0.01em] ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
          {site.name}
        </span>
        {withTagline && <span className="text-xs text-[#9A9EA6]">{site.tagline}</span>}
      </span>
    </span>
  )
}
