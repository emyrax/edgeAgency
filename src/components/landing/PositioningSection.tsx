import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { COMPARISON } from '../../data/landing'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'

export default function PositioningSection() {
  return (
    <section className="relative overflow-hidden bg-[#111722] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 hero-atmosphere-dark opacity-70" aria-hidden />
      <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              kicker="The difference"
              title="Most AI stays a demo."
              description="The gap is rarely model quality. It is everything around the model: ownership, permissions, data, approvals and the boring work of running it every day."
              tone="dark"
            />
            <FadeIn delay={0.05}>
              <p className="mt-6 max-w-md text-[13px] leading-relaxed text-white/45">
                We are not an innovation lab bolted onto the side of your business. We are the team that ships the
                workflow, then stays accountable for how it performs.
              </p>
              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#9bd6eb] transition-colors hover:text-white"
              >
                How we think
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </FadeIn>
          </div>

          <FadeIn delay={0.08} y={22}>
            <div className="overflow-hidden rounded-[24px] border border-white/[0.1] bg-white/[0.035]">
              <div className="hidden grid-cols-[0.7fr_1fr_1fr] gap-4 border-b border-white/10 px-5 py-3.5 sm:grid">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/30">Dimension</span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/30">Experimenting</span>
                <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#9bd6eb]">
                  <span className="h-1 w-1 rounded-full bg-[#9bd6eb]" /> Operating
                </span>
              </div>
              {COMPARISON.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-3 border-b border-white/[0.07] px-4 py-5 last:border-b-0 sm:grid-cols-[0.7fr_1fr_1fr] sm:gap-4 sm:px-5 sm:py-4"
                >
                  <span className="text-[11px] font-semibold text-white/70">{row.label}</span>
                  <div>
                    <span className="mb-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-white/25 sm:hidden">
                      Experimenting
                    </span>
                    <p className="text-[11.5px] leading-relaxed text-white/35">{row.experimenting}</p>
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-[#9bd6eb]/50 sm:hidden">
                      Operating
                    </span>
                    <p className="text-[11.5px] font-medium leading-relaxed text-white/75">{row.operating}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
