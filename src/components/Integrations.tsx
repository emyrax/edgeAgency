import { useRef, useEffect, type CSSProperties } from 'react'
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

      rows.forEach((row, i) => {
        const track = row.querySelector('.marquee-track') as HTMLElement
        if (!track) return
        const halfWidth = track.scrollWidth / 2
        const direction = i === 1 ? -1 : 1
        const speed = i === 1 ? 30 : i === 2 ? 44 : 38
        const duration = (halfWidth / 100) * (speed / 40)

        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: direction * -halfWidth,
            duration,
            ease: 'none',
            repeat: -1,
            modifiers: {
              x: gsap.utils.unitize((x) => parseFloat(x) % halfWidth),
            },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  const LogoRow = ({ items, reverse, speed }: { items: typeof INTEGRATIONS; reverse?: boolean; speed: string }) => (
    <div className="overflow-hidden py-3">
      <div
        className="marquee-track flex w-max items-center gap-5"
        style={{ '--marquee-speed': speed } as CSSProperties}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="integration-pill flex shrink-0 items-center gap-3 rounded-full border border-frost/10 bg-white/50 px-6 py-3 text-sm text-muted backdrop-blur-sm transition-all duration-300 hover:border-frost/25 hover:bg-white/70 hover:text-frost"
          >
            <BrandMark name={item.name} size={22} className="text-frost/70" />
            <span className="font-semibold tracking-wide">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} id="integrations" className="relative bg-base/45 py-24 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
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

      <div ref={row1Ref} className="relative mx-auto mt-14 max-w-full">
        <LogoRow items={INTEGRATIONS.slice(0, 6)} speed="38s" />
        <LogoRow items={INTEGRATIONS.slice(6, 12)} reverse speed="30s" />
        <LogoRow items={INTEGRATIONS.slice(12, 18)} speed="44s" />
      </div>
    </section>
  )
}
