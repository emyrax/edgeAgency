import { ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#111722] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 hero-atmosphere-dark opacity-90" aria-hidden />
      <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-20" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(47,98,161,0.28),transparent_68%)] blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <FadeIn y={22}>
          <SectionHead
            kicker="Start here"
            title="Bring us the workflow that keeps breaking."
            description="A 30-minute working session is enough to tell whether there is a real system worth building — and what it should cost."
            tone="dark"
            align="center"
          />
        </FadeIn>

        <FadeIn delay={0.08} y={18}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/get-started"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[13px] font-semibold text-[#111722] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf2fa]"
            >
              Start a project
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="mailto:miracle@theedgeagent.site"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-[13px] font-semibold text-white/75 backdrop-blur-md transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <Mail size={14} />
              Email the founder
            </a>
          </div>
          <p className="mt-5 text-center text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/30">
            Reply within two business days · Remote-first, Lagos-based
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
