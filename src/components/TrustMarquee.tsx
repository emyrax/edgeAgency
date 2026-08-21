import type { CSSProperties } from 'react'
import { TRUST_BRANDS } from '../data/content'
import { BrandMark } from './BrandLogos'

export default function TrustMarquee() {
  const items = [...TRUST_BRANDS, ...TRUST_BRANDS]
  return (
    <div className="marquee relative border-t border-frost/10 py-5">
      <p className="mb-4 text-center text-[11px] font-medium uppercase tracking-[0.34em] text-muted">
        Trusted by modern product teams
      </p>
      <div className="marquee-track items-center" style={{ '--marquee-speed': '34s' } as CSSProperties}>
        {items.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="mx-8 flex shrink-0 items-center gap-2.5 opacity-50 transition-opacity duration-300 hover:opacity-100"
          >
            <BrandMark name={name} size={22} />
            <span className="text-sm font-semibold tracking-wide text-ink">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}