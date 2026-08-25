import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { BadgeCheck, CheckCircle2, IdCard, KeyRound, Server, XCircle } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { BENTO } from '../data/content'

const GLYPH_MAP: Record<string, typeof KeyRound> = {
  idcard: IdCard,
  key: KeyRound,
  badgecheck: BadgeCheck,
  server: Server,
}

export default function BentoCompare() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.bento-card', sectionRef.current!)
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 64, opacity: 0, rotation: i % 2 === 0 ? -2.5 : 2.5, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.85,
            delay: (i % 3) * 0.09,
            ease: 'back.out(1.45)',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className="relative bg-base/50 py-24 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">04 · The difference</span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            Manual grind <span className="text-muted">vs</span> <span className="text-frost text-glow">the edge</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            Same business processes, same customers — one side runs on manual effort, the other runs itself.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2" style={{ perspective: 1200 }}>
          {BENTO.map((item) => {
            const Glyph = GLYPH_MAP[item.glyph] ?? Server
            return (
              <div key={item.title} className="bento-card gradient-card rounded-2xl p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-frost/20 bg-primary/15 text-frost">
                    <Glyph size={18} />
                  </span>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3 rounded-xl border border-frost/5 bg-base/60 p-4">
                    <XCircle size={17} className="mt-0.5 shrink-0 text-muted/60" />
                    <p className="flex-1 text-sm text-muted line-through decoration-muted/40">{item.legacy}</p>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-frost/20 bg-primary/15 p-4 transition-colors duration-300 group-hover:border-frost/40">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-frost" data-glow />
                    <p className="flex-1 text-sm font-medium text-frost">{item.edge}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Wide proof card */}
        <Reveal className="mt-5" y={40}>
          <div className="gradient-card relative overflow-hidden rounded-2xl p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/25 blur-[90px]" />
            <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                  What changes
                </p>
                <p className="mt-3 max-w-md text-2xl font-extrabold uppercase leading-tight text-ink sm:text-3xl">
                  Days of manual work become <span className="text-frost">minutes</span>.
                </p>
                <p className="mt-2 text-muted">
                  Once support, follow-up and document work run on agents, those hours stay with your team — every
                  week.
                </p>
              </div>
              <div className="grid w-full grid-cols-1 gap-4 border-l-0 pl-0 text-center sm:grid-cols-3 sm:gap-6 sm:pl-8 lg:w-auto lg:border-l lg:border-frost/10 lg:pl-12">
                {[
                  ['Fewer', 'manual tasks'],
                  ['Faster', 'response times'],
                  ['Zero', 'added headcount'],
                ].map(([val, label]) => (
                  <div key={label} className="text-center">
                    <p className="text-xl font-extrabold text-frost sm:text-2xl">{val}</p>
                    <p className="mt-1 text-xs text-muted">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}