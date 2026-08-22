import { useRef, type CSSProperties } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { BrandMark } from './BrandLogos'
import { INTEGRATIONS } from '../data/content'

export default function Integrations() {
  const sectionRef = useRef<HTMLElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)
  const row3Ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const scope = sectionRef.current
      if (!scope) return
      gsap.utils.toArray<HTMLElement>('.integration-pill', scope).forEach((pill) => {
        gsap.fromTo(
          pill,
          { opacity: 0, rotation: -6, x: 24 },
          {
            opacity: 1,
            rotation: 0,
            x: 0,
            duration: 0.6,
            stagger: 0.02,
            ease: 'back.out(1.5)',
            scrollTrigger: { trigger: pill, start: 'top 95%', once: true },
          },
        )
      })

      const rows = [row1Ref.current, row2Ref.current, row3Ref.current].filter(Boolean) as HTMLDivElement[]
      gsap.to(rows[0], {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.to(rows[1], {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.to(rows[2], {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: scope, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    },
    { scope: sectionRef },
  )

  const Row = ({ items, reverse, speed }: { items: typeof INTEGRATIONS; reverse?: boolean; speed: string }) => (
    <div className="marquee py-2">
      <div className={`marquee-track items-center ${reverse ? 'rev' : ''}`} style={{ '--marquee-speed': speed } as CSSProperties}>
        {[...items, ...items].map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="integration-pill glass mx-3 flex shrink-0 items-center gap-2.5 rounded-full px-5 py-2.5 text-sm text-muted transition-colors duration-300 hover:text-frost"
          >
            <BrandMark name={item.name} size={18} />
            <span className="font-medium">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} id="integrations" className="relative bg-base/45 py-24 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            05 · The ecosystem
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            Built on the stack <span className="text-frost text-glow">you already trust</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Frontier AI models, automation infrastructure and your everyday business tools — connected through APIs
            and webhooks. No rip-and-replace.
          </p>
        </Reveal>
      </div>

      <div ref={row1Ref} className="relative mx-auto mt-14 max-w-6xl px-2">
        <Row items={INTEGRATIONS.slice(0, 6)} speed="40s" />
        <Row items={INTEGRATIONS.slice(6, 12)} reverse speed="32s" />
        <Row items={INTEGRATIONS.slice(12, 18)} speed="46s" />
      </div>
    </section>
  )
}