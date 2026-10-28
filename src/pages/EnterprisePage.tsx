import { Lock, ShieldCheck, Users, Workflow } from 'lucide-react'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CheckMark, CTAButton, Eyebrow, Reveal, SectionHeading } from '../components/edgeagen/Brand'
import {
  CapabilityGrid,
  CtaBand,
  FaqSection,
  LogoMarquee,
  PageHero,
  TestimonialRail,
} from '../components/edgeagen/sections'
import { ENTERPRISE_BENEFITS } from '../data/edgeagen'

function EnterpriseVisual() {
  return (
    <div className="relative overflow-hidden rounded-[26px] border border-white/[0.11] bg-[#0c0c0c] p-2">
      <img src="/edgeagen/img/enterprise-hero-image1.webp" alt="edgeagen enterprise AI commerce overview" className="w-full rounded-[19px]" />
      <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2">
        {[
          { label: 'Uptime', value: '99.99%' },
          { label: 'Data', value: 'Encrypted' },
          { label: 'Access', value: 'SSO' },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-white/12 bg-black/65 p-2.5 text-center backdrop-blur-xl">
            <p className="text-[9px] uppercase tracking-[0.12em] text-white/34">{item.label}</p>
            <p className="mt-0.5 text-[11px] font-semibold text-white/78">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function EnterprisePage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Enterprise — edgeagen"
        description="Enterprise AI commerce infrastructure with governance, security, custom deployment, and dedicated support."
        path="/enterprise"
      />
      <PageHero
        eyebrow="Enterprise"
        title={
          <>
            AI commerce,
            <br />
            at enterprise scale.
          </>
        }
        body="Bring conversational product discovery to every brand, market, and catalog in your portfolio — with the controls your security and legal teams expect."
        primary="Talk to sales"
        primaryHref="/contact-us"
        secondary="Book a demo"
        secondaryHref="/book-a-demo"
        visual={<EnterpriseVisual />}
      />
      <LogoMarquee label="Built for teams operating at scale" />

      <section className="ea-section">
        <div className="ea-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="Why enterprise teams choose edgeagen"
              title={
                <>
                  Consistency is
                  <br />
                  an infrastructure problem.
                </>
              }
              body="At scale, one inconsistent answer becomes a brand, legal, or customer experience issue. edgeagen centralizes catalog knowledge, policy, and measurement so every deployment starts from the same truth."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {['Multi-brand', 'Multi-market', 'Multi-channel', 'Role-based access'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/46">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, title: 'Governance', body: 'Policy controls, audit logs, and approval workflows.' },
                { icon: Lock, title: 'Security', body: 'Encrypted data, SSO, and enterprise access controls.' },
                { icon: Workflow, title: 'Flexibility', body: 'APIs, webhooks, and custom deployment paths.' },
                { icon: Users, title: 'Partnership', body: 'Dedicated success and solution engineering.' },
              ].map((item) => (
                <div key={item.title} className="ea-panel p-5">
                  <item.icon size={18} strokeWidth={1.5} className="text-ea-orange" />
                  <h3 className="mt-5 text-[14px] font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[12px] leading-5 text-white/42">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CapabilityGrid
        eyebrow="Across the organization"
        title="One platform, many teams."
        body="edgeagen gives each team a useful view of the same conversation layer without creating another data silo."
        items={ENTERPRISE_BENEFITS}
      />

      <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
        <div className="ea-container grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Security and control"
              title={
                <>
                  Built for the
                  <br />
                  review process.
                </>
              }
              body="Security reviews are part of enterprise rollout, not an afterthought. edgeagen is designed to answer the questions legal, security, and procurement teams actually ask."
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {['SSO authentication', 'Role-based permissions', 'Encrypted data at rest', 'Audit-ready logs', 'Configurable retention', 'Dedicated environments'].map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] text-white/58">
                  <CheckMark />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CTAButton href="/contact-us" variant="ghost">
                Request a security overview
              </CTAButton>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0d0d0d] p-3">
              <img src="/edgeagen/img/enterprise-hero-image4.webp" alt="Enterprise security and governance" className="w-full rounded-[20px]" />
              <div className="absolute left-6 top-6 rounded-full border border-ea-lime/25 bg-black/65 px-3 py-1.5 text-[10px] font-semibold tracking-[0.1em] text-ea-lime backdrop-blur">
                GOVERNANCE LAYER ACTIVE
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TestimonialRail />
      <FaqSection limit={6} />
      <CtaBand
        title="Bring AI commerce to every brand you operate."
        body="Talk to our enterprise team about catalog scale, governance, deployment, and rollout."
        primary="Talk to sales"
        primaryHref="/contact-us"
      />
    </SiteLayout>
  )
}
