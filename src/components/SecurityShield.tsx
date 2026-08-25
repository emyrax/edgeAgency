import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { SECURITY_STATS } from '../data/content'

export default function SecurityShield() {
  const sectionRef = useRef<HTMLElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const scanRef = useRef<HTMLDivElement>(null)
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

      // Cursor interaction: shield tilts toward the pointer, glow tracks it,
      // pulse ring counter-drifts for depth, scan beam sweeps with cursor Y.
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const wrap = wrapRef.current
        const svg = wrap?.querySelector('svg')
        const glow = glowRef.current
        const ring = ringRef.current
        const scan = scanRef.current
        if (!wrap || !svg || !glow || !ring || !scan) return

        gsap.set(svg, { transformPerspective: 620 })
        gsap.set(scan, { autoAlpha: 0 })

        const rX = gsap.quickTo(svg, 'rotationX', { duration: 0.55, ease: 'power3.out' })
        const rY = gsap.quickTo(svg, 'rotationY', { duration: 0.55, ease: 'power3.out' })
        const gX = gsap.quickTo(glow, 'x', { duration: 0.65, ease: 'power3.out' })
        const gY = gsap.quickTo(glow, 'y', { duration: 0.65, ease: 'power3.out' })
        const pX = gsap.quickTo(ring, 'x', { duration: 0.8, ease: 'power3.out' })
        const pY = gsap.quickTo(ring, 'y', { duration: 0.8, ease: 'power3.out' })
        const sY = gsap.quickTo(scan, 'yPercent', { duration: 0.4, ease: 'power2.out' })

        const onMove = (e: MouseEvent) => {
          const r = wrap.getBoundingClientRect()
          const nx = (e.clientX - r.left) / r.width - 0.5
          const ny = (e.clientY - r.top) / r.height - 0.5
          rX(-ny * 14)
          rY(nx * 14)
          gX(nx * 46)
          gY(ny * 46)
          pX(nx * -18)
          pY(ny * -18)
          sY((ny + 0.5) * 100)
          gsap.to(scan, { autoAlpha: 0.85, duration: 0.25, overwrite: 'auto' })
        }
        const onLeave = () => {
          rX(0)
          rY(0)
          gX(0)
          gY(0)
          pX(0)
          pY(0)
          gsap.to(scan, { autoAlpha: 0, duration: 0.35, overwrite: 'auto' })
        }

        wrap.addEventListener('mousemove', onMove)
        wrap.addEventListener('mouseleave', onLeave)
        return () => {
          wrap.removeEventListener('mousemove', onMove)
          wrap.removeEventListener('mouseleave', onLeave)
        }
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="trust" className="relative bg-base/55 py-24 backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-14 sm:px-6 lg:grid-cols-[1fr,1.2fr]">
        <div ref={wrapRef} className="relative mx-auto flex w-full max-w-sm items-center justify-center">
          <div
            ref={ringRef}
            className="pulse-ring pointer-events-none absolute inset-6 rounded-full border border-frost/15 will-change-transform"
          />
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(29,79,143,0.12),transparent_66%)]" />
          <div
            ref={glowRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(30,111,168,0.28),transparent_62%)] opacity-70 blur-md will-change-transform sm:-inset-10"
          />
          <svg viewBox="0 0 48 52" className="relative w-52 text-frost will-change-transform" aria-hidden>
            <path
              ref={shieldPathRef}
              d="M24 2 L40 7 V22 C40 34 33 42 24 47 C15 42 8 34 8 22 V7 Z"
              fill="rgba(29,79,143,0.1)"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1}
              style={{ filter: 'drop-shadow(0 0 14px rgba(30,111,168,0.3))' }}
            />
            <path
              ref={checkPathRef}
              d="M17 25.5 22.5 31 32 19.5"
              fill="none"
              stroke="#1e6fa8"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1}
            />
          </svg>
          <div
            ref={scanRef}
            aria-hidden
            className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 h-px bg-gradient-to-r from-transparent via-frost to-transparent opacity-0 shadow-[0_0_12px_rgba(30,111,168,0.65)] will-change-transform"
          />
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

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4" style={{ perspective: 900 }}>
            {SECURITY_STATS.map((s, i) => (
              <Reveal key={s.stat} delay={i * 0.12} y={34} rotation={i === 1 ? 1.5 : -1.5}>
                <div className="glass rounded-2xl p-5 text-center">
                  <p className="text-base font-extrabold text-frost sm:text-lg">{s.stat}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">{s.note}</p>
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