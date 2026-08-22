import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowRight, CalendarClock, Radar } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { FUNNEL_STEPS } from '../data/content'

export default function DemoCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const spark1Ref = useRef<HTMLSpanElement>(null)
  const spark2Ref = useRef<HTMLSpanElement>(null)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  useGSAP(
    () => {
      const panel = panelRef.current
      const glow = glowRef.current
      if (!panel) return
      gsap.fromTo(
        panel,
        { rotation: -3, scale: 0.94, opacity: 0.4, y: 60 },
        {
          rotation: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 85%', once: true },
        },
      )
      if (glow) {
        gsap.fromTo(
          glow,
          { opacity: 0.35 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top 85%', end: 'bottom 60%', scrub: 1 },
          },
        )
      }
      gsap.to(spark1Ref.current, { rotate: 360, duration: 14, repeat: -1, ease: 'none' })
      gsap.to(spark2Ref.current, { rotate: -360, duration: 18, repeat: -1, ease: 'none' })
    },
    { scope: sectionRef },
  )

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section ref={sectionRef} id="demo" className="relative bg-base/60 py-28 backdrop-blur-[2px]">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative" style={{ perspective: 1400 }}>
          <div
            ref={glowRef}
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-primary/50 via-mid/40 to-frost/30 blur-2xl"
          />

          {/* Orbiting sparks */}
          <span ref={spark1Ref} className="pointer-events-none absolute left-6 top-6 z-10 text-frost" style={{ '--orbit-r': '30px' } as CSSProperties}>
            <span className="block text-lg">✦</span>
          </span>
          <span ref={spark2Ref} className="pointer-events-none absolute bottom-8 right-8 z-10 text-mid" style={{ '--orbit-r': '38px' } as CSSProperties}>
            <span className="block text-xl">✦</span>
          </span>

          <div
            ref={panelRef}
            className="glass relative overflow-hidden rounded-[2rem] px-8 py-14 text-center sm:px-14"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-primary/25 blur-[110px]" />

            <div className="relative">
              <Reveal>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                  <Radar size={14} className="animate-flow" />
                  Your move
                </span>
                <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[1.02] text-ink sm:text-6xl">
                  Automate your <span className="text-frost text-glow">most expensive process</span>
                </h2>
                <p className="mx-auto mt-5 max-w-lg leading-relaxed text-muted">
                  A 30-minute discovery call. Bring the workflow that costs you the most — we&rsquo;ll map the AI
                  opportunity, size the ROI and hand you the plan.
                </p>
              </Reveal>

              {/* Engagement funnel */}
              <Reveal delay={0.1}>
                <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-2 gap-y-2">
                  {FUNNEL_STEPS.map((step, i) => (
                    <span key={step} className="flex items-center gap-2">
                      <span
                        className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider ${
                          i === 0 ? 'border-frost/40 bg-primary/25 text-frost' : 'border-frost/15 text-muted'
                        }`}
                      >
                        {step}
                      </span>
                      {i < FUNNEL_STEPS.length - 1 && <span className="text-frost/40">→</span>}
                    </span>
                  ))}
                </div>
              </Reveal>

              <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-xl">
                <div className="glass glow-ring flex flex-col gap-2 rounded-2xl p-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Work email"
                    className="w-full flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-glow group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-navy px-6 py-3 text-sm font-bold text-white transition-transform duration-300 hover:scale-[1.03]"
                  >
                    {sent ? 'Booked · check your inbox' : 'Book a discovery call'}
                    {!sent && <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />}
                  </button>
                </div>
                <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
                  <CalendarClock size={13} />
                  No slideware. No sales script. Working systems only.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}