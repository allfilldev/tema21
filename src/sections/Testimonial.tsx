import { testimonial } from '@/content/site'

export function Testimonial() {
  return (
    <section aria-label="Testimoni" className="wrap section-y">
      <figure data-reveal className="mx-auto m-0 flex max-w-[840px] flex-col items-center gap-6 text-center">
        <svg width="40" height="32" viewBox="0 0 40 32" fill="#15171A" aria-hidden="true">
          <path d="M0 32V18C0 8 5 2 15 0l2 5c-5 2-8 5-8 10h7v17H0zm22 0V18c0-10 5-16 15-18l2 5c-5 2-8 5-8 10h7v17H22z" />
        </svg>
        <blockquote className="m-0 text-[22px] leading-[1.4] font-medium tracking-[-0.02em] md:text-[30px]">
          <p className="m-0">{testimonial.quote}</p>
        </blockquote>
        <figcaption className="text-[15px] text-muted">{testimonial.role}</figcaption>
      </figure>
    </section>
  )
}
