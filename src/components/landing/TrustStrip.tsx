import { INTEGRATIONS } from '../../data/content'
import { BrandMark } from '../BrandLogos'

export default function TrustStrip() {
  return (
    <div className="border-b border-black/[0.06] bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1240px] px-5 py-9 sm:px-8 sm:py-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            We build with the tools already in your stack
          </p>
          <div className="grid flex-1 grid-cols-3 gap-x-4 gap-y-4 sm:grid-cols-6 lg:grid-cols-9">
            {INTEGRATIONS.map(({ name }) => (
              <div
                key={name}
                className="flex items-center gap-1.5 text-muted/65 transition-colors duration-200 hover:text-ink"
              >
                <BrandMark name={name} size={15} className="shrink-0" />
                <span className="truncate text-[10.5px] font-medium tracking-[-0.01em]">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
