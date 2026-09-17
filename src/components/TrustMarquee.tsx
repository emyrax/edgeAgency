import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { TRUST_BRANDS } from '../data/content'
import { BrandMark } from './BrandLogos'

export default function TrustMarquee() {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const scope = gridRef.current
      if (!scope) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.fromTo(
        gsap.utils.toArray<HTMLElement>('.trust-tile', scope),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope, start: 'top 92%', once: true },
        },
      )
    },
    { scope: gridRef },
  )

  return (
    <div className="relative">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <div className="mb-8 flex w-full items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-frost/25" />
          <p className="shrink-0 text-center text-[11px] font-medium uppercase tracking-[0.34em] text-muted">
            Trusted by modern product teams
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-frost/25" />
        </div>

        <div ref={gridRef} className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_BRANDS.map((name) => (
            <div
              key={name}
              className="trust-tile group flex flex-col items-center justify-center gap-3 rounded-2xl border border-frost/10 bg-white/50 px-4 py-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-frost/25 hover:bg-white/70 hover:shadow-[0_12px_32px_-16px_rgba(30,111,168,0.4)]"
            >
              <BrandMark name={name} size={26} className="text-frost/80 transition-colors duration-300 group-hover:text-frost" />
              <span className="text-sm font-semibold tracking-wide text-ink/80 transition-colors duration-300 group-hover:text-ink">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}