import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CtaBand, FaqSection, LogoMarquee, PageHero, PricingSection, TestimonialRail } from '../components/edgeagen/sections'

export default function PricingPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Pricing — edgeagen"
        description="Simple AI commerce pricing. Start free, choose a plan, and scale AI credits and capabilities as you grow."
        path="/pricing"
      />
      <PageHero
        compact
        eyebrow="Pricing"
        title={
          <>
            Start free.
            <br />
            Scale when it works.
          </>
        }
        body="Every plan includes the core AI shopping experience. As conversations grow, add capacity, channels, and enterprise controls."
        primary="Start for free"
        primaryHref="/book-a-demo"
        secondary="Talk to sales"
        secondaryHref="/contact-us"
      />
      <PricingSection showTable compact />
      <LogoMarquee label="Trusted by commerce teams at every stage" />
      <TestimonialRail />
      <FaqSection filterable />
      <CtaBand
        title="Not sure which plan fits?"
        body="Tell us about your catalog and traffic. We will recommend the smallest plan that can prove value."
        primary="Talk to an expert"
        primaryHref="/contact-us"
        secondary="Book a demo"
        secondaryHref="/book-a-demo"
      />
    </SiteLayout>
  )
}
