import { PageMeta, softwareApplicationJsonLd } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { Reveal, SectionHeading, Eyebrow, CTAButton, CheckMark } from '../components/edgeagen/Brand'
import {
  AssistantBand,
  CapabilityGrid,
  CtaBand,
  FaqSection,
  FeatureSplit,
  LogoMarquee,
  MetricsBand,
  PageHero,
  PricingSection,
  TestimonialRail,
} from '../components/edgeagen/sections'
import { DEPLOY_TARGETS, PLATFORM_CAPABILITIES, PLATFORM_LAYERS } from '../data/edgeagen'

function PlatformVisual() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-8 ea-orange-glow opacity-35" />
      <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0d0d0d] p-2">
        <img src="/edgeagen/img/platform-hero-image1.webp" alt="edgeagen platform conversation interface" className="w-full rounded-[18px]" />
        <img src="/edgeagen/img/platform-hero-image2.svg" alt="" className="absolute left-5 top-5 h-8 w-auto opacity-80" />
        <div className="absolute bottom-5 right-5 rounded-2xl border border-white/12 bg-black/70 p-3.5 backdrop-blur-xl">
          <p className="text-[9px] uppercase tracking-[0.14em] text-white/38">Agent status</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
            Live · grounded
          </p>
        </div>
      </div>
    </div>
  )
}

export default function PlatformPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Platform — edgeagen"
        description="One platform for AI product discovery, product page guidance, conversation intelligence, and re-engagement."
        path="/platform"
        jsonLd={softwareApplicationJsonLd()}
      />
      <PageHero
        eyebrow="The platform"
        title={
          <>
            One system for
            <br />
            conversational commerce.
          </>
        }
        body="edgeagen connects your catalog, brand rules, and customer conversations into an AI layer that helps shoppers decide and helps your team learn."
        visual={<PlatformVisual />}
      />
      <LogoMarquee />
      <MetricsBand />

      <section className="ea-section">
        <div className="ea-container">
          <Reveal>
            <SectionHeading
              eyebrow="What it does"
              title={
                <>
                  From product data
                  <br />
                  to a confident decision.
                </>
              }
              body="Every answer is grounded in your catalog and shaped by your brand. The result is a shopping experience that feels helpful, not automated."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {PLATFORM_CAPABILITIES.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="ea-panel ea-panel-hover flex h-full items-start gap-5 p-6 sm:p-7">
                  <span className="font-ea-display text-xs text-white/25">0{index + 1}</span>
                  <div>
                    <h3 className="font-ea-display text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-white/46">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
        <div className="ea-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="How it works"
                title={
                  <>
                    A retrieval layer
                    <br />
                    with a point of view.
                  </>
                }
                body="The platform is not a model wrapped in a chat bubble. It is a pipeline that understands intent, retrieves approved data, enforces policy, and takes action."
              />
              <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.09]">
                <img src="/edgeagen/img/platform-hero-background-image.webp" alt="" className="aspect-[1.45] w-full object-cover opacity-85" loading="lazy" />
              </div>
            </div>
          </Reveal>
          <div className="space-y-3">
            {PLATFORM_LAYERS.map((layer, index) => (
              <Reveal key={layer.number} delay={index * 70}>
                <article className="rounded-[22px] border border-white/[0.09] bg-[#0d0d0d] p-6 transition-colors hover:border-white/[0.18] sm:p-8">
                  <div className="flex gap-5">
                    <span className="font-ea-display text-sm text-ea-orange">{layer.number}</span>
                    <div>
                      <h3 className="font-ea-display text-[27px] tracking-[-0.035em] text-white">{layer.title}</h3>
                      <p className="mt-2.5 text-[13px] leading-6 text-white/46">{layer.body}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ea-section">
        <div className="ea-container">
          <Reveal>
            <div className="rounded-[30px] border border-white/[0.1] bg-[#0c0c0c] p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <div>
                  <Eyebrow>Deployment</Eyebrow>
                  <h2 className="ea-h2 mt-5 text-white">Meet customers where the decision happens.</h2>
                  <p className="mt-4 text-[14px] leading-6 text-white/50">
                    Start with one surface, then extend the same agent across the journey. Your catalog and policies stay consistent.
                  </p>
                  <div className="mt-6">
                    <CTAButton href="/book-a-demo" variant="ghost">
                      Plan your rollout
                    </CTAButton>
                  </div>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {DEPLOY_TARGETS.map((target) => (
                    <div key={target} className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 text-[13px] text-white/64">
                      <CheckMark />
                      {target}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FeatureSplit
        eyebrow="Product page assistant"
        title={
          <>
            The product page,
            <br />
            finally conversational.
          </>
        }
        body="Answer the question behind the visit. Shoppers can compare options, check compatibility, and understand the trade-offs without leaving the page."
        image="/edgeagen/img/product-feature-image1.svg"
        reverse
        bullets={['Instant product answers', 'Side-by-side comparisons', 'Grounded in approved catalog data', 'Human handoff when confidence is low']}
      />

      <TestimonialRail />
      <AssistantBand />
      <PricingSection />
      <FaqSection limit={6} />
      <CtaBand title="Turn your catalog into a conversation." />
    </SiteLayout>
  )
}
