import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Bot, Code2, Compass, Megaphone, Package, Workflow } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { SERVICES, type Service } from '../data/content'

const GLYPH_MAP: Record<Service['glyph'], typeof Compass> = {
  compass: Compass,
  bot: Bot,
  workflow: Workflow,
  megaphone: Megaphone,
  code: Code2,
  package: Package,
}

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-card', sectionRef.current!)
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 70, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay: (i % 3) * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="services" className="relative bg-base/50 py-24 backdrop-blur-[2px]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            01 · What we do
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            Five divisions. <span className="text-frost text-glow">One AI-native partner.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            From strategy to shipped systems. We consult, build agents and automations, run AI-powered marketing,
            develop custom software — then productize what proves itself.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {SERVICES.map((service) => {
            const Glyph = GLYPH_MAP[service.glyph]
            return (
              <div key={service.id} className="service-card gradient-card group flex flex-col rounded-2xl p-7">
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-frost/20 bg-primary/15 text-frost transition-all duration-300 group-hover:border-frost/40 group-hover:shadow-[0_0_18px_rgba(30,111,168,0.25)]"
                  >
                    <Glyph size={20} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-muted opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-frost group-hover:opacity-100"
                  />
                </div>

                <h3 className="mt-5 text-lg font-bold text-ink">{service.title}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-mid">{service.tagline}</p>

                <ul className="mt-5 flex flex-col gap-2.5 border-t border-frost/10 pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-frost/70 shadow-[0_0_6px_rgba(30,111,168,0.45)]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
