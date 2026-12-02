import { clients, type ClientLogo } from '@/content/site'

/** Ikon geometris buatan sendiri (viewBox 32), satu per logo sesuai urutan di `clients.logos`. */
const icons = [
  <g key="a" fill="none" stroke="currentColor" strokeWidth="3.5">
    <circle cx="16" cy="16" r="11" />
    <circle cx="16" cy="16" r="4" fill="currentColor" stroke="none" />
  </g>,
  <path key="b" d="M16 4l13 23H3z" />,
  <path key="c" d="M16 3l11 6.5v13L16 29 5 22.5v-13z" />,
  <g key="d">
    <rect x="4" y="4" width="11" height="11" rx="3" />
    <rect x="17" y="17" width="11" height="11" rx="3" />
    <rect x="17" y="4" width="11" height="11" rx="5.5" opacity="0.45" />
  </g>,
  <path key="e" d="M3 20c4-9 8-9 13 0s9 9 13 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />,
  <path key="f" d="M16 3l13 13-13 13L3 16z" />,
]

function Wordmark({ logo }: { logo: ClientLogo }) {
  switch (logo.variant) {
    case 'stack':
      return (
        <span className="flex flex-col leading-none">
          <span className="text-[9px] font-semibold tracking-[0.18em] uppercase">{logo.sub}</span>
          <span className="mt-0.5 text-[15px] font-semibold tracking-[-0.02em]">{logo.name}</span>
        </span>
      )
    case 'caps':
      return <span className="text-[13px] font-semibold tracking-[0.22em] uppercase">{logo.name}</span>
    case 'lower':
      return <span className="text-base font-semibold tracking-[-0.05em] lowercase">{logo.name}</span>
    case 'split':
      return (
        <span className="text-[15px] tracking-[-0.02em]">
          <span className="font-semibold">{logo.name}</span>
          <span className="font-normal">{logo.sub}</span>
        </span>
      )
  }
}

/** Enam logo mock: ikon geometris + wordmark nama fiktif, tanpa merek nyata. */
export function ClientStrip() {
  return (
    <section aria-label="Klien" className="wrap flex flex-wrap items-center gap-8 border-b border-line py-12">
      <p data-reveal className="m-0 max-w-[220px] flex-[0_0_220px] text-sm leading-[1.5] font-medium text-muted">
        {clients.label}
      </p>
      <ul aria-hidden="true" data-reveal-stagger className="m-0 grid flex-[1_1_600px] list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {clients.logos.map((logo, i) => (
          <li
            key={logo.name}
            className="flex h-14 items-center justify-center gap-2 rounded-xl bg-surface px-3 text-[#8A8E96] hover:text-ink"
          >
            <svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor" className="flex-none">
              {icons[i % icons.length]}
            </svg>
            <Wordmark logo={logo} />
          </li>
        ))}
      </ul>
    </section>
  )
}
