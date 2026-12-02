import { FaqList } from '@/components/FaqList'
import { faq, faqIntro } from '@/content/faq'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="wrap section-y grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
      <div data-reveal className="flex flex-col gap-4">
        <span className="text-sm font-semibold text-ink">{faqIntro.label}</span>
        <h2 id="faq-title" className="h2-section">
          {faqIntro.title}
        </h2>
        <p className="m-0 text-base leading-[1.6] text-muted">{faqIntro.lead}</p>
      </div>
      <FaqList items={faq} animated />
    </section>
  )
}
