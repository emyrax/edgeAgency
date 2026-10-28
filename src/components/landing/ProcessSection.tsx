import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROCESS_STEPS } from '../../data/content'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'

const OUTPUTS: Record<string, string> = {
  '01': 'Opportunity map, ROI ranges and a shortlist you can defend.',
  '02': 'A workflow architecture, system design and delivery plan.',
  '03': 'A working agent, automation or product in your stack.',
  '04': 'A live system with permissions, monitoring and rollback.',
  '05': 'A cost, quality and adoption review with next moves.',
  '06': 'A reusable asset, internal capability or new product line.',
}

export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-[#f5f5f7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              kicker="How we work"
              title="Small steps. Compounding systems."
              description="No twelve-month transformation theatre. We find the highest-leverage workflow, ship it, prove it, then decide what deserves to scale."
            />
            <FadeIn delay={0.05}>
              <div className="mt-8 rounded-2xl border border-black/[0.08] bg-white p-5">
                <p className="font-display text-[17px] font-semibold leading-snug tracking-[-0.03em] text-ink">
                  “The goal is not more AI. It is a business that needs less manual work to grow.”
                </p>
                <p className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Edge operating principle
                </p>
              </div>
              <Link
                to="/get-started"
                className="group mt-6 inline-flex items-center gap-2 text-[12.5px] font-semibold text-ink transition-colors hover:text-[#2f62a1]"
              >
                Bring us a workflow
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </FadeIn>
          </div>

          <div>
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.n}
                data-process-step
                className="process-step group border-t border-black/[0.1] py-6 transition-colors duration-300 last:border-b sm:py-7"
              >
                <div className="grid gap-3 sm:grid-cols-[46px_1fr] sm:gap-5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-muted/60 transition-colors group-[.is-active]:text-[#2f62a1]">
                    {step.n}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-[clamp(1.45rem,2.6vw,2rem)] font-semibold tracking-[-0.045em] text-ink">
                        {step.title}
                      </h3>
                      <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted/50">
                        {step.n === '06' ? 'Compounding' : 'Workflow'}
                      </span>
                    </div>
                    <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">{step.blurb}</p>
                    <p className="mt-3 border-l border-[#2f62a1]/25 pl-3 text-[11.5px] leading-relaxed text-ink/60">
                      {OUTPUTS[step.n]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
