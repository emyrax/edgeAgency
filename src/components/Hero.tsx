import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Play, Terminal, X } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import TrustMarquee from './TrustMarquee'
import concept from '../assets/concept.mp4'
import { useHeroSettings, youTubeEmbedUrl } from '../lib/settings'
import { HERO_MODULES } from '../data/content'

const HEADLINE: { text: string; gradient?: boolean }[] = [
  { text: 'BUILD' },
  { text: 'THE' },
  { text: 'AI-NATIVE', gradient: true },
  { text: 'BUSINESS' },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [showConcept, setShowConcept] = useState(false)
  const { hero } = useHeroSettings()

  const demoVideo = hero?.mediaType === 'video' && hero.mediaUrl ? hero.mediaUrl : concept
  const demoImage = hero?.mediaType === 'image' && hero.mediaUrl ? hero.mediaUrl : null
  const demoYouTube = hero?.mediaType === 'youtube' && hero.mediaUrl ? youTubeEmbedUrl(hero.mediaUrl) : null

  useGSAP(
    () => {
      const scope = sectionRef.current
      if (!scope) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // Entrance sequence — spec order: headline → sphere → card → marquee
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      if (!reduce) {
        tl.fromTo(
          '.hero-word',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
        )
        tl.fromTo(
          '.hero-tag',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          '-=0.45',
        )
        tl.fromTo(
          globeRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.15, ease: 'back.out(1.7)' },
          '-=0.55',
        )
        tl.fromTo(
          cardRef.current,
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1 },
          '-=0.8',
        )
        tl.fromTo(
          marqueeRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.55',
        )
        tl.fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.3')
      } else {
        gsap.set('.hero-word, .hero-tag, .hero-card-inner', { opacity: 1 })
        gsap.set(globeRef.current, { scale: 1, opacity: 1 })
        gsap.set(marqueeRef.current, { opacity: 0.6 })
      }

      // Scroll-out: hero content drifts and fades as you leave the viewport
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -80,
          opacity: 0,
          scale: 0.955,
          ease: 'power2.in',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom 25%', scrub: 0.8 },
        })
      }

      // Globe parallax
      if (globeRef.current) {
        gsap.fromTo(
          globeRef.current,
          { scale: 0.92, opacity: 0.5, y: 40 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true },
          },
        )
      }
      gsap.to(globeRef.current, {
        yPercent: -14,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      })

      // Dynamic [ 001 / 006 ] counter — hero scroll progress maps to the six modules
      if (!reduce) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
          onUpdate: (self) => {
            setActive(Math.min(HERO_MODULES.length - 1, Math.max(0, Math.round(self.progress * (HERO_MODULES.length - 1)))))
          },
        })
      }
    },
    { scope: sectionRef },
  )

  const closeConcept = () => setShowConcept(false)

  return (
    <section ref={sectionRef} id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Base surface + atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-base" />
      <div className="pointer-events-none absolute inset-0 bg-hero-atmosphere" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

      {/* Ambient halo orbs */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-primary/30 blur-[110px] animate-bob" />
      <div className="pointer-events-none absolute -right-16 top-1/2 h-96 w-96 rounded-full bg-mid/25 blur-[120px] animate-bob-slow" />

      {/* CENTER BACKDROP — CSS animated globe visual */}
      <div
        ref={globeRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-90"
      >
          <div className="relative mt-[-6vh] h-[220px] w-[220px] sm:h-[300px] sm:w-[300px] md:h-[360px] md:w-[360px] lg:h-[430px] lg:w-[430px]">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full border border-frost/10 animate-[orbit_20s_linear_infinite]" />
            <div className="absolute inset-[8%] rounded-full border border-frost/8 animate-[orbit_28s_linear_infinite_reverse]" />
            <div className="absolute inset-[16%] rounded-full border border-frost/6 animate-[orbit_36s_linear_infinite]" />

            {/* Radial gradient core */}
            <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle_at_center,rgba(29,79,143,0.18),rgba(30,111,168,0.08)_50%,transparent_72%)]" />

            {/* Inner wireframe rings */}
            <div className="absolute inset-[20%] rounded-full border border-frost/8" />
            <div className="absolute inset-[30%] rounded-full border border-frost/6" />

            {/* Center glow */}
            <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_center,rgba(30,111,168,0.22),transparent_70%)] animate-[pulse_4s_ease-in-out_infinite]" />

            {/* Orbiting dots */}
            {[
              { size: 'h-2 w-2', color: 'bg-frost/60', ring: 'animate-[orbit_12s_linear_infinite]', inset: 'inset-[5%]' },
              { size: 'h-1.5 w-1.5', color: 'bg-mid/50', ring: 'animate-[orbit_18s_linear_infinite_reverse]', inset: 'inset-[12%]' },
              { size: 'h-1 w-1', color: 'bg-primary/40', ring: 'animate-[orbit_24s_linear_infinite]', inset: 'inset-[25%]' },
              { size: 'h-2.5 w-2.5', color: 'bg-frost/40', ring: 'animate-[orbit_16s_linear_infinite_reverse]', inset: 'inset-[2%]' },
              { size: 'h-1 w-1', color: 'bg-mid/35', ring: 'animate-[orbit_30s_linear_infinite]', inset: 'inset-[18%]' },
              { size: 'h-1.5 w-1.5', color: 'bg-primary/45', ring: 'animate-[orbit_22s_linear_infinite_reverse]', inset: 'inset-[8%]' },
            ].map((dot, i) => (
              <div key={i} className={`absolute ${dot.inset} ${dot.ring}`}>
                <div className={`${dot.size} ${dot.color} rounded-full shadow-[0_0_8px_rgba(30,111,168,0.4)]`} />
              </div>
            ))}
          </div>
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:pt-28"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr),minmax(0,0.65fr)] lg:gap-10">
          {/* LEFT — tag, pill, headline, subcopy, CTAs */}
          <div>
            <div
              className="hero-tag mt-3 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-frost"
              style={{ borderColor: 'rgba(22, 51, 84, 0.18)', background: 'rgba(255,255,255,0.6)' }}
            >
              <span className="pulse-ring h-1.5 w-1.5 rounded-full bg-emerald-400" />
              AI-Native Agency
            </div>

            <h1
              className="mt-7 max-w-3xl text-[clamp(2.4rem,6.2vw,5.2rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-ink"
              style={{ perspective: 900 }}
            >
              {HEADLINE.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-2 align-top whitespace-pre">
                  <span
                    className={`hero-word inline-block ${word.gradient ? 'text-gradient-frost' : ''}`}
                  >
                    {word.text}
                    {'\u00a0'}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-tag mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              The AI-native agency that takes businesses from experimenting with AI to operating with it — consulting,
              agents, automation, marketing and custom development, end to end.
            </p>

            {/* CTAs — promoted next to the headline */}
            <div className="hero-tag mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#demo"
                className="btn-glow group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105"
                style={{ boxShadow: 'var(--glow-blue)', border: '1px solid rgba(255,255,255,0.55)' }}
              >
                Book a Discovery Call
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <button
                type="button"
                onClick={() => setShowConcept(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-frost/25 bg-base/40 px-7 py-3.5 text-sm font-semibold text-frost backdrop-blur-md transition-colors duration-300 hover:bg-frost/10"
              >
                <Play size={14} className="fill-frost" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* RIGHT — glass status card */}
          <div ref={cardRef} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="hero-card-inner relative overflow-hidden rounded-2xl p-7 backdrop-blur-2xl"
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                boxShadow: 'var(--glow-blue)',
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-microgrid opacity-40" />
              <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-primary/25 blur-[70px]" />

              <div className="relative">
                {/* Active module label */}
                <div className="flex items-center gap-2">
                  <Terminal size={13} className="text-frost" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-frost">
                    {HERO_MODULES[active]}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Full-lifecycle delivery from one partner — measurable ROI, governed by design.
                </p>

                {/* Capability readout — synced to scroll progress */}
                <ul className="mt-5 space-y-2.5 border-t border-frost/10 pt-5">
                  {HERO_MODULES.map((module, i) => (
                    <li
                      key={module}
                      className={`flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 ${
                        i === active ? 'text-frost' : 'text-muted/50'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-500 ${
                          i === active ? 'bg-frost shadow-[0_0_10px_rgba(30,111,168,0.55)]' : 'bg-muted/30'
                        }`}
                      />
                      {module}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll pointer-events-none absolute bottom-20 left-1/2 z-10 hidden -translate-x-1/2 md:block lg:bottom-24">
        <div className="flex flex-col items-center gap-2 text-muted">
          <span className="text-[10px] font-medium uppercase tracking-[0.32em]">Scroll</span>
          <div className="h-9 w-5 rounded-full border border-frost/30 p-1">
            <div className="h-2 w-1.5 animate-bounce rounded-full bg-frost/80" />
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div ref={marqueeRef} className="relative z-10 mb-6 px-6">
        <TrustMarquee />
      </div>

      <AnimatePresence>
        {showConcept && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-base-deep/85 p-4 backdrop-blur-sm"
            onClick={closeConcept}
            role="dialog"
            aria-modal="true"
            aria-label="Concept film"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="glass relative w-full max-w-2xl overflow-hidden rounded-2xl p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between px-2">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-frost">Hero · demo</span>
                <button
                  type="button"
                  onClick={closeConcept}
                  aria-label="Close"
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:text-frost"
                >
                  <X size={16} />
                </button>
              </div>
              {demoYouTube ? (
                <iframe
                  src={demoYouTube}
                  title="The Edge Agent demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full rounded-xl"
                />
              ) : demoImage ? (
                <img src={demoImage} alt="The Edge Agent demo" className="h-auto w-full rounded-xl" />
              ) : (
                <video src={demoVideo} controls autoPlay playsInline className="h-auto w-full rounded-xl" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
