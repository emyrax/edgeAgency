import { PageMeta, organizationJsonLd } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CTAButton, Eyebrow, Reveal, SectionHeading } from '../components/edgeagen/Brand'
import { AssistantBand, CtaBand, ImpactBand, PageHero, TestimonialRail } from '../components/edgeagen/sections'
import { TEAM, VALUES } from '../data/edgeagen'

function AboutVisual() {
  return (
    <div className="relative overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#0c0c0c] p-2">
      <video className="aspect-[1.05] w-full rounded-[19px] object-cover" autoPlay muted loop playsInline poster="/edgeagen/img/about-hero-poster.jpg" aria-label="Inside edgeagen">
        <source src="/edgeagen/video/about-hero-video.webm" type="video/webm" />
        <source src="/edgeagen/video/about-hero-video.mp4" type="video/mp4" />
      </video>
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
        <div className="rounded-2xl border border-white/12 bg-black/65 p-3.5 backdrop-blur-xl">
          <p className="text-[9px] uppercase tracking-[0.14em] text-white/38">Our focus</p>
          <p className="mt-1 text-[12px] font-semibold text-white">  An AI-native agency building the agents, automations and software that let a business operate with less
              manual work. Also commerce, made conversational</p>
        </div>
        <img src="/edgeagen/brand/team-logo.svg" alt="" className="h-8 opacity-60" />
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="About — edgeagen"
        description="edgeagen is building the AI layer for conversational commerce. Meet the team and the principles behind the platform."
        path="/about"
        jsonLd={organizationJsonLd()}
      />
      <PageHero
        eyebrow="About edgeagen"
        title={
          <>
            We are building
            <br />
          Automations layer that let a business operate with less
              manual work .
          </>
        }
        body="edgeagen started with a simple observation: customers describe what they need, but storefronts still ask them to browse. We are closing that gap with AI that is useful, grounded, and accountable."
        visual={<AboutVisual />}
      />

      <ImpactBand />

      <section className="ea-section">
        <div className="ea-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <img src="/edgeagen/img/about-hero-image1.webp" alt="" className="aspect-[0.85] w-full rounded-[22px] border border-white/10 object-cover" loading="lazy" />
              <img src="/edgeagen/img/about-hero-image2.webp" alt="" className="mt-8 aspect-[0.85] w-full rounded-[22px] border border-white/10 object-cover" loading="lazy" />
              <img src="/edgeagen/img/about-hero-image3.webp" alt="" className="-mt-4 aspect-[0.85] w-full rounded-[22px] border border-white/10 object-cover" loading="lazy" />
              <div className="mt-4 flex aspect-[0.85] flex-col justify-between rounded-[22px] border border-ea-orange/25 bg-ea-orange/10 p-5">
                <Eyebrow>Since 2024</Eyebrow>
                <p className="font-ea-display text-[25px] leading-tight tracking-[-0.04em] text-white">
                  Built by operators, engineers, and commerce obsessives.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  The interface
                  <br />
                  should meet the intent.
                </>
              }
              body="Product discovery is still shaped by the limitations of page-based software. Customers translate their needs into keywords, filters, and menus. The storefront rarely gets to ask a useful follow-up question."
            />
            <div className="mt-6 space-y-4 text-[14px] leading-7 text-white/48">
              <p>
                Edgeagen was created to change that. We combine retrieval, policy, and conversational design so commerce teams can offer a knowledgeable guide at the exact moment a customer is deciding.
              </p>
              <p>
                Our team is remote-first and deeply practical. We care about catalog quality, measurable outcomes, and the unglamorous details that make AI trustworthy in production.
              </p>
            </div>
            <div className="mt-8">
              <CTAButton href="/contact-us" variant="ghost">
                Meet the team
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
        <div className="ea-container">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="Principles we build against."
              body="These are not posters on a wall. They are the trade-offs we make when the work gets ambiguous."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 60}>
                <article className="group overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0d0d0d]">
                  <div className="aspect-[1.75] overflow-hidden">
                    <img src={value.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-ea-display text-[26px] tracking-[-0.035em] text-white">{value.title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-white/44">{value.body}</p>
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
            <SectionHeading align="center" eyebrow="Team" title="Small team. Serious surface area." body="Operators from commerce, AI research, and product engineering, working on one of the most interesting shifts in retail." />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {TEAM.map((member, index) => (
              <Reveal key={member.name} delay={index * 45}>
                <article>
                  <div className="overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0d0d0d]">
                    <img src={member.image} alt={member.name} className="aspect-[0.88] w-full object-cover grayscale transition-all duration-500 hover:grayscale-0" loading="lazy" />
                  </div>
                  <h3 className="mt-3 text-[14px] font-semibold text-white">{member.name}</h3>
                  <p className="mt-0.5 text-[11px] text-white/38">{member.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialRail />
      <AssistantBand />
      <CtaBand
        title="Automate the next version of your manual work flow with us."
        body="Whether you are testing one product page or rolling out across a portfolio, we would like to hear what you are solving."
        primary="Book a demo"
        primaryHref="/book-a-demo"
      />
    </SiteLayout>
  )
}
