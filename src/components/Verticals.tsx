import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import {
  Briefcase,
  Building2,
  GraduationCap,
  Home,
  Landmark,
  Palette,
  Rocket,
  ShoppingCart,
} from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { INDUSTRIES } from '../data/content'

const GLYPH_MAP: Record<(typeof INDUSTRIES)[number]['glyph'], typeof Building2> = {
  building: Building2,
  rocket: Rocket,
  cart: ShoppingCart,
  home: Home,
  cap: GraduationCap,
  briefcase: Briefcase,
  palette: Palette,
  landmark: Landmark,
}

export default function Verticals() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.industry-pill', sectionRef.current!).forEach((pill, i) => {
        gsap.fromTo(
          pill,
          { y: 34, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: (i % 4) * 0.07,
            ease: 'back.out(1.6)',
            scrollTrigger: { trigger: pill, start: 'top 94%', once: true },
          },
        )
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="industries" className="relative bg-base/50 py-20 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            Who we serve
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-4xl">
            Built for teams that <span className="text-frost text-glow">feel the drag</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            If your business runs on repetitive workflows, growing support volume or expensive marketing effort,
            there&rsquo;s an automation with your name on it.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => {
            const Glyph = GLYPH_MAP[industry.glyph]
            return (
              <div
                key={industry.name}
                className="industry-pill glass group flex min-w-0 items-center gap-3 rounded-2xl px-4 py-4 transition-all duration-300 hover:border-frost/30 hover:bg-primary/10 sm:gap-4 sm:px-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-frost/15 bg-primary/15 text-mid transition-colors duration-300 group-hover:text-frost">
                  <Glyph size={18} />
                </span>
                <span className="min-w-0 truncate text-sm font-semibold text-ink">{industry.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
