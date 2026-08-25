import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { PROCESS_STEPS } from '../data/content'

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const scope = sectionRef.current
      const line = lineRef.current
      const steps = stepsRef.current
      if (!scope || !line || !steps) return

      // Draw the connector as the user scrolls through the steps
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: { trigger: steps, start: 'top 78%', end: 'bottom 55%', scrub: 0.6 },
        },
      )

      gsap.utils.toArray<HTMLElement>('.process-step', scope).forEach((step, i) => {
        gsap.fromTo(
          step,
          { y: 54, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 88%', once: true },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="process" className="relative bg-base/45 py-24 backdrop-blur-[2px]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            03 · How we work
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            One lifecycle. <span className="text-frost text-glow">Zero hand-holding.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Every engagement runs the same proven path — from the first audit to systems that keep compounding after
            we ship.
          </p>
        </Reveal>

        <div ref={stepsRef} className="relative mt-16">
          {/* Connector — horizontal on desktop */}
          <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-frost/10 lg:block">
            <div
              ref={lineRef}
              className="h-full w-full bg-gradient-to-r from-frost via-primary to-mid shadow-[0_0_12px_rgba(30,111,168,0.35)]"
            />
          </div>

          <ol className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.n} className="process-step relative flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-frost/25 bg-base-deep font-mono text-sm font-bold text-frost shadow-[0_0_20px_rgba(29,79,143,0.18)]">
                  {step.n}
                </div>
                <h3 className="mt-5 text-base font-bold uppercase tracking-wide text-ink">{step.title}</h3>
                <p className="mt-2 max-w-[24ch] text-sm leading-relaxed text-muted">{step.blurb}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Growth model strip */}
        <Reveal y={40} className="mt-16">
          <div className="glass glow-ring mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-3 rounded-2xl px-4 py-6 sm:px-8">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">
              Growth model
            </span>
            {['Consult', 'Build', 'Automate', 'Productize', 'Scale'].map((word, i) => (
              <span key={word} className="flex items-center gap-3">
                <span
                  className={`font-extrabold uppercase tracking-wide ${
                    i === 4 ? 'text-frost text-glow' : 'text-ink'
                  }`}
                >
                  {word}
                </span>
                {i < 4 && <span className="text-frost/50">→</span>}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
