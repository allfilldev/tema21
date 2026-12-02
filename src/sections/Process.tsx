import { SectionHeading } from '@/components/SectionHeading'
import { process } from '@/content/site'
import { cn } from '@/lib/cn'

export function Process() {
  return (
    <section aria-labelledby="proses-title" className="wrap flex flex-col gap-10 pb-[72px] md:pb-[104px]">
      <SectionHeading reveal id="proses-title" label={process.label} title={process.title} />
      <ol data-reveal-stagger className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, i) => (
          <li
            key={step.title}
            className={cn('flex flex-col gap-3 border-t-2 border-line pt-5', i === 0 && 'draw-line')}
          >
            <span className={cn('text-[15px] font-semibold', i === 0 ? 'text-ink' : 'text-subtle')}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="m-0 text-[19px] font-semibold">{step.title}</h3>
            <p className="m-0 text-[15px] leading-[1.6] text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
