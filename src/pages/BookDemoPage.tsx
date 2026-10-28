import { CheckCircle2, Clock3, Sparkles } from 'lucide-react'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CheckMark, Eyebrow, Reveal, SectionHeading } from '../components/edgeagen/Brand'
import { LogoMarquee, TestimonialRail } from '../components/edgeagen/sections'
import { LeadForm } from '../components/edgeagen/LeadForm'

export default function BookDemoPage() {
  return (
    <SiteLayout>
      <PageMeta
        title="Book a demo — edgeagen"
        description="See how edgeagen turns your product catalog into a conversational AI shopping experience. Book a 30-minute walkthrough."
        path="/book-a-demo"
      />
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute inset-0 ea-grid opacity-70" />
        <div className="pointer-events-none absolute -top-40 left-1/3 h-[450px] w-[760px] ea-orange-glow opacity-55" />
        <div className="ea-container relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-24">
          <Reveal>
            <Eyebrow>
              <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
              Book a demo
            </Eyebrow>
            <h1 className="ea-h1 mt-6 text-white">
              See your catalog
              <br />
              <span className="text-white/48">become a conversation.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-7 text-white/56">
              A 30-minute working session, not a generic deck. We will look at your product pages, discuss your catalog, and show how an AI shopping agent would handle real customer questions.
            </p>

            <div className="mt-8 space-y-3">
              {[
                'A live walkthrough of the edgeagen platform',
                'A catalog and readiness check for your store',
                'A practical rollout path for one high-intent surface',
              ].map((item) => (
                <div key={item} className="flex gap-2.5 text-[13px] text-white/62">
                  <CheckMark />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((n) => (
                  <img key={n} src={`/edgeagen/img/book-demo-user-image${n}.webp`} alt="" className="h-8 w-8 rounded-full border-2 border-[#0c0c0c] object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-[10px] text-ea-orange">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Sparkles key={index} size={10} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-0.5 text-[11px] text-white/44">Join commerce teams already building with edgeagen.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <LeadForm type="demo" />
            <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-white/30">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={11} />
                30 minutes
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={11} />
                No commitment
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <LogoMarquee label="Commerce teams building with edgeagen" />

      <section className="ea-section">
        <div className="ea-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="What to expect"
              title="A working session, built around your store."
              body="We come prepared to look at your actual catalog, product pages, and customer questions. You leave with a clear view of where AI can help and what it would take to launch."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {['Catalog review', 'Live agent demo', 'Rollout plan', 'Measurement frame'].map((item) => (
                <div key={item} className="rounded-xl border border-white/[0.08] px-4 py-3 text-[12px] text-white/54">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0d0d0d] p-2.5">
              <img src="/edgeagen/img/hero-dashboard.webp" alt="edgeagen demo dashboard" className="w-full rounded-[18px]" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <TestimonialRail heading={false} />
    </SiteLayout>
  )
}
