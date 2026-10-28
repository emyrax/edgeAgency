import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CtaBand, FaqSection, PageHero } from '../components/edgeagen/sections'

export default function FaqPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="FAQs — edgeagen"
        description="Answers about edgeagen AI shopping agents, catalog setup, integrations, pricing, credits, and support."
        path="/faqs"
      />
      <PageHero
        compact
        eyebrow="FAQs"
        title={
          <>
            The details,
            <br />
            before you connect.
          </>
        }
        body="What teams usually want to know about catalog readiness, deployment, AI behavior, pricing, and support."
        primary="Book a demo"
        primaryHref="/book-a-demo"
        secondary="Contact us"
        secondaryHref="/contact-us"
      />
      <FaqSection heading={false} filterable />
      <CtaBand
        title="Have a question we did not answer?"
        body="Talk to an expert who can look at your catalog and give you a specific answer."
        primary="Talk to an expert"
        primaryHref="/contact-us"
      />
    </SiteLayout>
  )
}
