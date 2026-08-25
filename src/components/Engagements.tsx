import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { ENGAGEMENTS } from '../data/content'

export default function Engagements() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.engagement-card', sectionRef.current!)
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 64, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: i * 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: cards[0], start: 'top 85%', once: true },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="engagements" className="relative bg-base/55 py-24 backdrop-blur-[2px]">
      <div className="pointer-events-none absolute left-1/2 top-16 h-72 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-mid/15 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            07 · Ways to engage
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            Start small. <span className="text-frost text-glow">Prove ROI. Scale.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Three ways in — priced around business outcomes and complexity, never hours. Every engagement begins with
            a measurable problem.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {ENGAGEMENTS.map((plan) => (
            <div
              key={plan.name}
              className={`engagement-card gradient-card relative flex flex-col rounded-2xl p-6 sm:p-8 ${
                plan.featured ? 'glow-ring lg:-my-4 lg:py-12' : ''
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-frost/30 bg-primary px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_20px_rgba(29,79,143,0.28)]">
                  <Sparkles size={11} />
                  Most popular
                </span>
              )}

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-extrabold uppercase tracking-wide text-ink">{plan.name}</h3>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-frost">{plan.price}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{plan.duration}</p>

              <p className="mt-5 border-t border-frost/10 pt-5 text-sm leading-relaxed text-muted">
                <span className="font-semibold text-ink">Best for: </span>
                {plan.bestFor}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-frost/25 bg-primary/20 text-frost">
                      <Check size={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-transform duration-300 hover:scale-[1.03] ${
                  plan.featured
                    ? 'btn-glow bg-gradient-to-r from-primary to-navy text-white'
                    : 'border border-frost/25 text-frost hover:bg-frost/10'
                }`}
              >
                {plan.cta}
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
