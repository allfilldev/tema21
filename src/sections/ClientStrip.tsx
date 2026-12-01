import { clients } from '@/content/site'

/** Enam logo abstrak buatan sendiri: bentuk geometris + garis pengganti nama, tanpa merek nyata. */
const marks = [
  <g key="a"><circle cx="16" cy="16" r="9" /><rect x="34" y="10" width="46" height="5" rx="2.5" /><rect x="34" y="19" width="30" height="4" rx="2" /></g>,
  <g key="b"><path d="M16 6l10 18H6z" /><rect x="34" y="11" width="40" height="5" rx="2.5" /><rect x="34" y="20" width="24" height="4" rx="2" /></g>,
  <g key="c"><path d="M16 6l9 5v10l-9 5-9-5V11z" /><rect x="34" y="13" width="50" height="6" rx="3" /></g>,
  <g key="d"><rect x="7" y="7" width="18" height="18" rx="4" /><rect x="34" y="10" width="36" height="5" rx="2.5" /><rect x="34" y="19" width="44" height="4" rx="2" /></g>,
  <g key="e"><path d="M5 20c4-8 7-8 11 0s7 8 11 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><rect x="34" y="13" width="42" height="6" rx="3" /></g>,
  <g key="f"><path d="M16 5l11 11-11 11L5 16z" /><rect x="34" y="10" width="28" height="5" rx="2.5" /><rect x="34" y="19" width="40" height="4" rx="2" /></g>,
]

export function ClientStrip() {
  return (
    <section aria-label="Klien" className="wrap flex flex-wrap items-center gap-8 border-b border-line py-12">
      <p className="m-0 max-w-[220px] flex-[0_0_220px] text-sm leading-[1.5] font-medium text-muted">{clients.label}</p>
      <ul aria-hidden="true" className="m-0 grid flex-[1_1_600px] list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {marks.map((mark, i) => (
          <li key={i} className="flex h-14 items-center justify-center rounded-xl bg-surface text-[#A3A7AE]">
            <svg width="92" height="32" viewBox="0 0 92 32" fill="currentColor">
              {mark}
            </svg>
          </li>
        ))}
      </ul>
    </section>
  )
}
