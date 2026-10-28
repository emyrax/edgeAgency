import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { Reveal, SectionHeading, Eyebrow, CTAButton } from '../components/edgeagen/Brand'
import {
  AssistantBand,
  CapabilityGrid,
  CtaBand,
  FaqSection,
  FeatureSplit,
  LogoMarquee,
  ModulesSection,
  PageHero,
  PricingSection,
  TestimonialRail,
} from '../components/edgeagen/sections'
import { FEATURE_CAPABILITIES } from '../data/edgeagen'

function FeatureVisual() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-6 ea-lime-glow opacity-40" />
      <div className="relative grid gap-3 sm:grid-cols-2">
        <img src="/edgeagen/img/feature-hero-image1.webp" alt="AI product comparison" className="w-full rounded-[24px] border border-white/10 object-cover sm:mt-8" />
        <img src="/edgeagen/img/feature-hero-image2.webp" alt="AI shopping conversation" className="w-full rounded-[24px] border border-white/10 object-cover" />
        <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-black/75 px-4 py-2 text-[11px] text-white/66 backdrop-blur-xl">
          <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
          Answers grounded in 12,480 products
        </div>
      </div>
    </div>
  )
}

export default function FeaturePage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Features — edgeagen"
        description="Conversational product guidance, multi-channel experiences, conversation analytics, testing, and intelligent commerce workflows."
        path="/feature"
      />
      <PageHero
        eyebrow="Features"
        title={
          <>
            Every conversation
            <br />
            moves the decision forward.
          </>
        }
        body="edgeagen gives commerce teams the controls, insight, and deployment options to make AI a reliable part of the buying experience."
        visual={<FeatureVisual />}
      />
      <LogoMarquee />

      <CapabilityGrid
        eyebrow="Core capabilities"
        title="A complete toolkit for AI-led commerce."
        body="Everything needed to launch, measure, and improve an AI shopping experience without stitching together a dozen tools."
        items={FEATURE_CAPABILITIES}
      />

      <ModulesSection />

      <FeatureSplit
        eyebrow="Conversation intelligence"
        title={
          <>
            See what customers
            <br />
            are actually asking.
          </>
        }
        body="Every conversation becomes a signal. Understand the objections, comparisons, and product gaps that never show up in a funnel report."
        image="/edgeagen/img/key-feature-image2.webp"
        bullets={['Question and intent clustering', 'Product interest tracking', 'Conversion signal analysis', 'Export to your analytics stack']}
      />

      <FeatureSplit
        eyebrow="Brand controls"
        title={
          <>
            Automation with
            <br />
            a firm boundary.
          </>
        }
        body="Define approved claims, tone, escalation rules, and prohibited topics. Test responses before they reach a customer."
        image="/edgeagen/img/enterprice-feature-image3.webp"
        reverse
        bullets={['Approved messaging library', 'Policy and guardrail testing', 'Human handoff thresholds', 'Audit-ready conversation logs']}
      />

      <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
        <div className="ea-container">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Built to expand"
                title="Start with one feature. Grow into a system."
                body="The modules share the same catalog, policy, and measurement layer, so each new surface inherits what the last one learned."
              />
              <CTAButton href="/platform" variant="ghost">
                Explore the platform
              </CTAButton>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {[
              { label: 'Discovery', title: 'Find the right product', body: 'Intent-led search and guided narrowing.' },
              { label: 'Decision', title: 'Understand the trade-offs', body: 'Comparisons, answers, and reassurance.' },
              { label: 'Retention', title: 'Finish the journey', body: 'Re-engagement triggered by real intent.' },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 60}>
                <div className="rounded-2xl border border-white/[0.09] p-6">
                  <Eyebrow>{item.label}</Eyebrow>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-white/44">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialRail />
      <AssistantBand />
      <PricingSection />
      <FaqSection limit={6} />
      <CtaBand title="See the features on your catalog." />
    </SiteLayout>
  )
}
