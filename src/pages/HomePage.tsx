import { ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTAButton, Eyebrow, Reveal } from '../components/edgeagen/Brand'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import {
  AssistantBand,
  BenefitsGrid,
  CtaBand,
  FaqSection,
  LegacySection,
  LogoMarquee,
  MetricsBand,
  ModulesSection,
  PricingSection,
  TestimonialRail,
  UpdatesGrid,
} from '../components/edgeagen/sections'
import { BRAND } from '../data/edgeagen'
import { PageMeta } from '../lib/seo'

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <video className="ea-hero-video" autoPlay muted loop playsInline poster="/edgeagen/img/hero-poster.jpg" aria-hidden="true">
        <source src="/edgeagen/video/hero-video.webm" type="video/webm" />
        <source src="/edgeagen/video/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 ea-hero-shade" />
      <div className="absolute inset-0 ea-grid opacity-60" />

      <div className="ea-container relative pb-16 pt-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <Eyebrow className="!bg-black/25 !text-white/64 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
              {BRAND.hero.badge}
            </Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="ea-h1 mt-7 text-white">
              AI that scales your brand
              <br />
              <span className="text-white/48">with consistency.</span>
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-white/56 sm:text-[17px]">{BRAND.hero.body}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <CTAButton href="/book-a-demo">{BRAND.hero.primary}</CTAButton>
              <CTAButton href="/book-a-demo" variant="ghost">
                {BRAND.hero.secondary}
              </CTAButton>
            </div>
          </Reveal>
          <Reveal delay={280}>
            <p className="mt-5 text-[11px] text-white/30">No credit card required. 200 AI credits included.</p>
          </Reveal>
        </div>

        <Reveal delay={240} className="relative mx-auto mt-12 max-w-5xl sm:mt-16">
          <div className="pointer-events-none absolute -inset-x-10 -top-8 h-40 ea-orange-glow opacity-35" />
          <div className="relative overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#0b0b0b] p-1.5 shadow-[0_40px_120px_rgba(0,0,0,0.6)] sm:rounded-[28px] sm:p-2.5">
            <div className="flex items-center gap-1.5 px-2.5 pb-2.5 pt-1">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="ml-3 rounded-full border border-white/8 px-2 py-0.5 text-[8px] tracking-wide text-white/22">edgeagen.app / agent</span>
            </div>
            <div className="overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#0a0a0a] sm:rounded-[20px]">
              <img src="/edgeagen/img/hero-dashboard.webp" alt="edgeagen AI shopping agent dashboard" className="w-full" fetchPriority="high" />
            </div>
          </div>

          <div className="absolute -left-3 top-[34%] hidden w-[210px] rounded-2xl border border-white/12 bg-[#101010]/90 p-3.5 shadow-2xl backdrop-blur-xl md:block">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ea-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
              Intent captured
            </div>
            <p className="mt-2 text-[12px] leading-5 text-white/72">I need a waterproof jacket for long hikes.</p>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] text-white/34">
              <Sparkles size={11} className="text-ea-orange" />
              3 matches. Comparison ready.
            </div>
          </div>

          <div className="absolute -right-4 bottom-[18%] hidden w-[180px] rounded-2xl border border-white/12 bg-[#101010]/90 p-3.5 shadow-2xl backdrop-blur-xl md:block">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/38">Conversion lift</span>
              <ArrowUpRight size={12} className="text-ea-lime" />
            </div>
            <p className="mt-1.5 font-ea-display text-[27px] font-semibold tracking-[-0.04em] text-white">+18.4%</p>
            <div className="mt-2 flex items-end gap-1">
              {[22, 31, 28, 42, 48, 44, 62].map((height, index) => (
                <span key={index} className="w-full rounded-sm bg-ea-orange/60" style={{ height: `${height * 0.42}px` }} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative border-t border-white/[0.07] bg-black/30">
        <div className="ea-container flex flex-col items-center justify-between gap-3 py-4 text-[11px] text-white/32 sm:flex-row">
          <span className="inline-flex items-center gap-2">
            <MessageSquare size={12} />
            Built for product pages, discovery flows, and AI assistants
          </span>
          <Link to="/platform" className="inline-flex items-center gap-1.5 text-white/48 transition-colors hover:text-white">
            See how the platform works
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <SiteLayout>
      <PageMeta
        title="edgeagen — AI that scales your brand with consistency"
        description={BRAND.description}
        path="/"
      />
      <Hero />
      <LogoMarquee />
      <MetricsBand />
      <BenefitsGrid />
      <ModulesSection />
      <LegacySection />
      <TestimonialRail />
      <AssistantBand />
      <PricingSection />
      <FaqSection limit={6} />
      <UpdatesGrid />
      <CtaBand />
    </SiteLayout>
  )
}


