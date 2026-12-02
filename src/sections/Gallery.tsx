import Image from 'next/image'
import { SectionHeading } from '@/components/SectionHeading'
import { galleryIntro, galleryRows, type GalleryPhoto } from '@/content/gallery'
import { site } from '@/content/site'

function Tile({ photo, dup }: { photo: GalleryPhoto; dup?: boolean }) {
  return (
    <li
      {...(dup ? { 'data-dup': true, 'aria-hidden': true } : {})}
      className="relative mr-3 h-[160px] flex-none overflow-hidden rounded-2xl bg-media md:mr-4 md:h-[220px]"
      style={{ aspectRatio: `${photo.width} / 220` }}
    >
      <Image src={photo.src} alt={dup ? '' : photo.alt} fill sizes={`${photo.width}px`} className="object-cover" />
      <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-[5px] text-xs font-medium">{photo.label}</span>
    </li>
  )
}

/** Dua baris foto selebar layar, berjalan berlawanan arah dengan CSS. Berhenti saat hover. */
export function Gallery() {
  return (
    <section aria-labelledby="galeri-title" className="flex flex-col gap-10 overflow-hidden pb-[72px] md:pb-[104px]">
      <SectionHeading
        reveal
        id="galeri-title"
        label={galleryIntro.label}
        title={galleryIntro.title}
        className="wrap"
        aside={
          <a
            href={site.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center text-[15px] font-semibold text-ink no-underline hover:underline"
          >
            {galleryIntro.instagramLabel}
          </a>
        }
      />
      <div data-reveal="fade" className="flex flex-col gap-3 md:gap-4">
        {galleryRows.map((row, r) => (
          <div key={r} className="marquee">
            <ul className="marquee-track m-0 list-none p-0" data-reverse={r === 1}>
              {row.map((photo) => (
                <Tile key={photo.src} photo={photo} />
              ))}
              {row.map((photo) => (
                <Tile key={`${photo.src}-dup`} photo={photo} dup />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
