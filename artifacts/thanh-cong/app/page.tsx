import Hero from '@/components/sections/Hero'
import TrustTicker from '@/components/sections/TrustTicker'
import CoursesGrid from '@/components/sections/CoursesGrid'
import ScrollJourney from '@/components/sections/ScrollJourney'
import WhyUsStats from '@/components/sections/WhyUsStats'
import FleetShowcase from '@/components/sections/FleetShowcase'
import Schedule from '@/components/sections/Schedule'
import Testimonials from '@/components/sections/Testimonials'
import NewsPreview from '@/components/sections/NewsPreview'
import PartnersMarquee from '@/components/sections/PartnersMarquee'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustTicker />
      <CoursesGrid />
      <ScrollJourney />
      <WhyUsStats />
      <FleetShowcase />
      <Schedule />
      <Testimonials />
      <NewsPreview />
      <PartnersMarquee />
      <ContactSection />
    </>
  )
}
