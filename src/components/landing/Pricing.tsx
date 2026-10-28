import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ENGAGEMENTS } from '../../data/content'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'

const PLAN_KEYS = ['audit', 'pilot', 'retainer'] as const

export default function Pricing() {
  return (
    <section id="engagements" className="relative bg-[#f5f5f7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            kicker="Ways to start"
            title="Start small. Stay accountable."
            description="Three ways to work together. Every engagement begins with a working session, a clear scope and a defined outcome — not an open-ended retainer."
          />
          <p className="max-w-xs text-[11.5px] leading-relaxed text-muted md:text-right">
            Not sure which fits? Start with the audit. It is the cheapest way to avoid building the wrong thing.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {ENGAGEMENTS.map((engagement, index) => {
            const featured = Boolean(engagement.featured)
            return (
              <FadeIn key={engagement.name} delay={index * 0.05} y={22}>
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-[24px] border p-6 ${
                    featured
                      ? 'border-[#111722] bg-[#111722] text-white shadow-[0_24px_70px_-30px_rgba(17,23,34,0.55)]'
                      : 'border-black/[0.08] bg-white text-ink'
                  }`}
                >
                  {featured ? (
                    <span className="absolute right-5 top-5 rounded-full border border-[#9bd6eb]/20 bg-[#9bd6eb]/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[#9bd6eb]">
                      Most common
                    </span>
                  ) : null}

                  <div>
                    <p className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${featured ? 'text-white/35' : 'text-muted'}`}>
                      {engagement.duration}
                    </p>
                    <h3 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.045em]">{engagement.name}</h3>
                    <p className={`mt-2 min-h-[38px] text-[11.5px] leading-relaxed ${featured ? 'text-white/45' : 'text-muted'}`}>
                      {engagement.bestFor}
                    </p>
                  </div>

                  <p className="mt-6 font-display text-[20px] font-semibold tracking-[-0.03em]">{engagement.price}</p>

                  <div className={`my-5 h-px ${featured ? 'bg-white/10' : 'bg-black/[0.07]'}`} />

                  <ul className="space-y-2.5">
                    {engagement.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          size={12}
                          strokeWidth={2.5}
                          className={`mt-0.5 shrink-0 ${featured ? 'text-[#9bd6eb]' : 'text-[#2f62a1]'}`}
                        />
                        <span className={`text-[11.5px] leading-relaxed ${featured ? 'text-white/65' : 'text-ink/65'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/get-started?plan=${PLAN_KEYS[index]}`}
                    className={`group mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[12px] font-semibold transition-all duration-200 ${
                      featured
                        ? 'bg-white text-[#111722] hover:bg-[#eaf2fa]'
                        : 'border border-black/10 text-ink hover:bg-[#f5f5f7]'
                    }`}
                  >
                    {engagement.cta}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </FadeIn>
            )
          })}
        </div>

        <p className="mt-6 text-center text-[10.5px] text-muted/70">
          Scope and pricing are confirmed after a short working session. No lock-in for the audit or pilot.
        </p>
      </div>
    </section>
  )
}
