import type { ReactNode } from 'react'

type SectionHeadProps = {
  kicker: string
  title: string
  description?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHead({
  kicker,
  title,
  description,
  tone = 'light',
  align = 'left',
  className = '',
}: SectionHeadProps) {
  const dark = tone === 'dark'
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <p
        className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
          dark ? 'text-[#9bd6eb]' : 'text-[#2f62a1]'
        }`}
      >
        {kicker}
      </p>
      <h2
        data-split
        className={`mt-4 text-balance font-display text-[clamp(2.2rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <div
          className={`mt-6 max-w-2xl text-[15px] leading-relaxed sm:text-[16px] ${
            centered ? 'mx-auto' : ''
          } ${dark ? 'text-white/60' : 'text-muted'}`}
        >
          {description}
        </div>
      ) : null}
    </div>
  )
}
