import { ArrowDown, ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HERO } from '../../data/landing'
import HeroSystem from './HeroSystem'

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden bg-[#111722] pb-14 pt-[126px] text-white sm:pb-20 sm:pt-[152px]">
      <div className="pointer-events-none absolute inset-0 hero-atmosphere-dark" aria-hidden />
      <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-40" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p
            data-hero-fade
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.045] px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.02em] text-white/65 backdrop-blur-md"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9bd6eb] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#9bd6eb]" />
            </span>
            {HERO.eyebrow}
          </p>

          <h1 className="mt-7 font-display text-[clamp(3rem,8.6vw,7.4rem)] font-semibold leading-[0.9] tracking-[-0.065em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                {HERO.headline}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block text-[#9bd6eb]">
                {HERO.headlineAccent}
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mx-auto mt-6 max-w-2xl text-balance text-[15.5px] leading-relaxed text-white/55 sm:text-[17px]"
          >
            {HERO.description}
          </p>

          <div data-hero-fade className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/get-started"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[13.5px] font-semibold text-[#111722] shadow-[0_14px_40px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf2fa]"
            >
              {HERO.primaryCta}
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#edge-onboarding"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-6 text-[13.5px] font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/10"
            >
              <Play size={12} className="fill-white/80 text-white/80" />
              {HERO.secondaryCta}
            </a>
          </div>

          <p data-hero-fade className="mt-5 text-[10.5px] font-medium tracking-[0.01em] text-white/30">
            {HERO.note}
          </p>
        </div>

        <div data-hero-stage className="mt-12 sm:mt-16">
          <HeroSystem />
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/25">
          <ArrowDown size={12} className="animate-bounce" />
          Scroll to see the system
        </div>
      </div>
    </section>
  )
}
