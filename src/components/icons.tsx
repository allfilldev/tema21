import type { ReactNode } from 'react'
import type { ScopeIcon } from '@/content/services'

const paths: Record<ScopeIcon, ReactNode> = {
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M6 16V10a4 4 0 014-4h6M18 8v6a4 4 0 01-4 4H8" />
    </>
  ),
  bib: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 10h6M7 14h10" />
    </>
  ),
  pack: (
    <>
      <path d="M6 8h12l-1 12H7L6 8z" />
      <path d="M9 8V6a3 3 0 016 0v2" />
    </>
  ),
  water: <path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
  timer: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2 2M9 2h6" />
    </>
  ),
}

/** Ikon garis cakupan layanan di kotak abu. */
export function ScopeIconBox({ icon, size = 40 }: { icon: ScopeIcon; size?: 40 | 44 }) {
  return (
    <span className={`flex items-center justify-center rounded-xl bg-tint ${size === 44 ? 'h-11 w-11' : 'h-10 w-10'}`}>
      <svg width={size === 44 ? 22 : 20} height={size === 44 ? 22 : 20} viewBox="0 0 24 24" fill="none" stroke="#15171A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths[icon]}
      </svg>
    </span>
  )
}
