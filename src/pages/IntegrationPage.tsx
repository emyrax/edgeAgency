import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { Eyebrow, Reveal, SectionHeading } from '../components/edgeagen/Brand'
import { CtaBand, FaqSection, IntegrationGrid, PageHero } from '../components/edgeagen/sections'

export default function IntegrationPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Integrations — edgeagen"
        description="Connect commerce, communication, analytics, and automation tools to your edgeagen AI shopping agent."
        path="/integration"
      />
      <PageHero
        eyebrow="Integrations"
        title={
          <>
            Your stack,
            <br />
            connected to intent.
          </>
        }
        body="edgeagen fits into the systems you already use. Connect your catalog, storefront, messaging, analytics, and automation tools without replatforming."
        primary="Explore integrations"
        primaryHref="#integrations"
        secondary="Book a demo"
        secondaryHref="/book-a-demo"
        visual={
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0c0c0c] p-3">
            <img src="/edgeagen/img/platform-hero-image3.webp" alt="edgeagen integrations" className="w-full rounded-[18px]" />
            <div className="absolute inset-x-8 bottom-8 flex items-center justify-between rounded-2xl border border-white/12 bg-black/60 px-4 py-3 backdrop-blur-xl">
              <span className="text-[11px] text-white/48">Catalog synced</span>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ea-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
                Live
              </span>
            </div>
          </div>
        }
      />

      <div id="integrations">
        <IntegrationGrid />
      </div>

      <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
        <div className="ea-container">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="How connection works"
              title="Three steps to a grounded agent."
              body="No replatform. No six-month integration project. Connect the sources that make your assistant useful, then launch."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { number: '01', title: 'Connect your catalog', body: 'Sync products, attributes, pricing, inventory, and content from your commerce platform.' },
              { number: '02', title: 'Set the rules', body: 'Define approved knowledge, tone, escalation paths, and the surfaces where the agent can act.' },
              { number: '03', title: 'Launch and learn', body: 'Deploy on one surface, review real conversations, and expand with evidence.' },
            ].map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="relative h-full rounded-[22px] border border-white/[0.09] bg-[#0d0d0d] p-6">
                  <Eyebrow>{step.number}</Eyebrow>
                  <h3 className="mt-5 font-ea-display text-2xl tracking-[-0.03em] text-white">{step.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-white/44">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection limit={5} />
      <CtaBand title="Connect your catalog. Start the conversation." />
    </SiteLayout>
  )
}
