import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'

type CountUpProps = {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
  className?: string
  separator?: boolean
}

export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.8,
  className,
  separator = true,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = prefix + value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix
        return
      }
      const fmt = (n: number) =>
        prefix +
        n.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) +
        suffix

      const state = { v: 0 }
      gsap.to(state, {
        v: value,
        duration,
        ease: 'power3.out',
        snap: decimals > 0 ? { v: Math.pow(10, decimals) } : { v: 1 },
        onUpdate: () => {
          el.textContent = separator ? fmt(state.v) : fmt(state.v)
        },
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      })
    },
    { scope: ref, dependencies: [value, decimals, separator] },
  )

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  )
}