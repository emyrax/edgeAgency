import { ArrowUpRight, Clock, Headphones, Handshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { Eyebrow, Reveal } from '../components/edgeagen/Brand'
import { PageHero } from '../components/edgeagen/sections'
import { LeadForm } from '../components/edgeagen/LeadForm'

export default function ContactPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Contact — edgeagen"
        description="Talk to the edgeagen team about AI product discovery, enterprise deployment, partnerships, or support."
        path="/contact-us"
      />
      <PageHero
        compact
        eyebrow="Contact"
        title={
          <>
            Let's talk about
            <br />
            your catalog.
          </>
        }
        body="Tell us what you are trying to solve. We will point you to the right next step, whether that is a demo, a technical conversation, or a partner introduction."
        secondary=""
      />

      <section className="pb-20 sm:pb-28">
        <div className="ea-container grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div>
              <Eyebrow>Direct lines</Eyebrow>
              <h2 className="ea-h3 mt-5 text-white">The right conversation, not a generic form.</h2>
              <div className="mt-8 space-y-3">
                {[
                  { icon: Handshake, title: 'Sales & partnerships', body: 'Catalog fit, pricing, and multi-brand rollout.', link: '/book-a-demo', label: 'Book a demo' },
                  { icon: Headphones, title: 'Customer support', body: 'Existing account, launch, or technical issue.', link: '/faqs', label: 'Visit support' },
                  { icon: Clock, title: 'Response time', body: 'We usually reply within one business day.', link: '/book-a-demo', label: 'Choose a time' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5">
                    <div className="flex items-start gap-4">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-ea-orange">
                        <item.icon size={16} strokeWidth={1.6} />
                      </div>
                      <div>
                        <h3 className="text-[13px] font-semibold text-white">{item.title}</h3>
                        <p className="mt-1 text-[12px] leading-5 text-white/42">{item.body}</p>
                        <Link to={item.link} className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/58 transition-colors hover:text-white">
                          {item.label}
                          <ArrowUpRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.09]">
                <img src="/edgeagen/img/contact-image1.webp" alt="" className="aspect-[1.7] w-full object-cover" loading="lazy" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <LeadForm type="contact" />
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  )
}
