import { BriefForm } from '@/sections/BriefForm'
import { ClientStrip } from '@/sections/ClientStrip'
import { Faq } from '@/sections/Faq'
import { FeaturedService } from '@/sections/FeaturedService'
import { Gallery } from '@/sections/Gallery'
import { Hero } from '@/sections/Hero'
import { Portfolio } from '@/sections/Portfolio'
import { Process } from '@/sections/Process'
import { Rental } from '@/sections/Rental'
import { Services } from '@/sections/Services'
import { Testimonial } from '@/sections/Testimonial'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <Services />
      <FeaturedService />
      <Portfolio />
      <Process />
      <Rental />
      <Testimonial />
      <Gallery />
      <BriefForm />
      <Faq />
    </>
  )
}
