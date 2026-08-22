import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import CountUp from './CountUp'
import { SECURITY_STATS } from '../data/content'

export default function SecurityShield() {
  const sectionRef = useRef<HTMLElement>(null)
  const shieldPathRef = useRef<SVGPathElement>(null)
  const checkPathRef = useRef<SVGPathElement>(null)

  useGSAP(
    () => {
      const shield = shieldPathRef.current
      const check = checkPathRef.current
      if (shield) {
        gsap.fromTo(
          shield,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', scrub: 0.7 },
          },
        )
      }
      if (check) {
        gsap.fromTo(
          check,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', end: 'top 45%', scrub: 0.7 },
          },
        )
      }
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="trust" className="relative bg-base/55 py-24 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1fr,1.2fr]">
        <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">
          <div className="pulse-ring pointer-events-none absolute inset-6 rounded-full border border-frost/15" />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(47,98,161,0.22),transparent_66%)]" />
          <svg viewBox="0 0 48 52" className="relative w-52 text-frost" aria-hidden>
            <path
              ref={shieldPathRef}
              d="M24 2 L40 7 V22 C40 34 33 42 24 47 C15 42 8 34 8 22 V7 Z"
              fill="rgba(47,98,161,0.14)"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1}
              style={{ filter: 'drop-shadow(0 0 14px rgba(155,214,235,0.55))' }}
            />
            <path
              ref={checkPathRef}
              d="M17 25.5 22.5 31 32 19.5"
              fill="none"
              stroke="#9bd6eb"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1}
            />
          </svg>
        </div>

        <div>
          <Reveal>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
              06 · The trust layer
            </span>
            <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
              Secure by default. <span className="text-frost text-glow">Audited by design.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Role-based access, encryption in transit and at rest, immutable audit logs and human approval on
              high-impact actions. We collect only the data we need — automating never means losing control.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4" style={{ perspective: 900 }}>
            {SECURITY_STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.12} y={34} rotation={i === 1 ? 1.5 : -1.5}>
                <div className="glass rounded-2xl p-5 text-center">
                  <CountUp
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals}
                    className="text-2xl font-extrabold text-frost sm:text-3xl"
                  />
                  <p className="mt-2 text-sm font-semibold text-ink">{s.label}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {['Role-based access', 'Human approval gates', 'Data minimization', 'Audit log export'].map((tag) => (
                <span key={tag} className="rounded-full border border-frost/15 px-4 py-1.5 text-xs font-medium text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}