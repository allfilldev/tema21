import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'light' | 'dark' | 'outline' | 'outline-light'
type Size = 'md' | 'sm'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: boolean
  className?: string
  /** Buka di tab baru (WhatsApp, Maps). */
  external?: boolean
}

const variants: Record<Variant, string> = {
  light: 'bg-white text-ink hover:bg-white/85',
  dark: 'bg-ink text-white hover:bg-ink/85',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/35 text-white font-medium hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  md: 'min-h-[52px] px-[26px] text-base',
  sm: 'min-h-11 px-5 text-[15px]',
}

export function ArrowIcon({ className = '', size = 18 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={cn('transition-transform duration-500 ease-premium group-hover:translate-x-1', className)}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** Tombol pill berupa link. Semua tujuan di tema ini anchor atau URL luar, jadi cukup <a>. */
export function Button({ href, children, variant = 'dark', size = 'md', arrow, className, external }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold no-underline transition-colors',
        variants[variant],
        sizes[size],
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {arrow && <ArrowIcon />}
    </a>
  )
}
