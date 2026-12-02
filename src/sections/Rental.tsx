import Image from 'next/image'
import { Button } from '@/components/Button'
import { SectionHeading } from '@/components/SectionHeading'
import { rental, rentalIntro } from '@/content/rental'
import { cn } from '@/lib/cn'
import { waLink } from '@/lib/whatsapp'

export function Rental() {
  return (
    <section id="rental" aria-labelledby="rental-title" className="bg-surface">
      <div className="wrap section-y flex flex-col gap-10">
        <SectionHeading
          reveal
          id="rental-title"
          label={rentalIntro.label}
          title={rentalIntro.title}
          titleClassName="max-w-[560px]"
          aside={
            <Button href={waLink(rentalIntro.message)} external size="sm" className="min-h-12 px-[22px]">
              {rentalIntro.cta}
            </Button>
          }
        />
        <ul data-reveal-stagger className="m-0 grid list-none auto-rows-[188px] grid-flow-row-dense grid-cols-2 gap-3 p-0 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[210px] lg:grid-cols-4">
          {rental.map((tile) =>
            tile.kind === 'note' ? (
              <li
                key={tile.label}
                className={cn(tile.span, 'on-dark flex flex-col justify-between gap-3 rounded-[var(--radius-card)] bg-ink p-4 text-white sm:p-5')}
              >
                <h3 className="m-0 text-lg leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[26px]">{tile.label}</h3>
                <p className="m-0 text-[13px] leading-[1.5] font-medium sm:text-sm">{tile.caption}</p>
              </li>
            ) : (
              <li
                key={tile.label}
                className={cn(
                  tile.span,
                  'group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-media',
                  tile.size === 'lg' ? 'p-4 sm:p-6' : 'p-3 sm:p-5',
                  tile.caption ? 'justify-between' : 'justify-start',
                )}
              >
                <Image
                  src={tile.image!}
                  alt={tile.alt!}
                  fill
                  sizes={tile.sizes}
                  className="object-cover transition-[scale] duration-700 ease-premium group-hover:scale-[1.04]"
                />
                <h3
                  className={cn(
                    'relative m-0 self-start rounded-full bg-white font-semibold',
                    tile.size === 'lg' ? 'px-3.5 py-2 text-base sm:text-xl' : 'px-3 py-[7px] text-sm sm:text-base',
                  )}
                >
                  {tile.label}
                </h3>
                {tile.caption && (
                  <p
                    className={cn(
                      'relative m-0 self-start rounded-[14px] bg-white px-3.5 py-2.5 leading-[1.45] font-medium sm:px-4 sm:py-3',
                      tile.size === 'lg' ? 'max-w-[360px] text-sm sm:text-[15px]' : 'text-[13px] sm:text-sm',
                    )}
                  >
                    {tile.caption}
                  </p>
                )}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  )
}
