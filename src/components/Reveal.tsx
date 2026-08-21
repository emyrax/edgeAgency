import { useRef, type ElementType, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'

type RevealProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  delay?: number
  y?: number
  rotation?: number
  scale?: number
  once?: boolean
}

export default function Reveal({
  children,
  className,
  as: Tag = 'div',
  delay = 0,
  y = 50,
  rotation = 0,
  scale = 1,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        el,
        { y, opacity: 0, rotation, scale: 0.96 * scale },
        {
          y: 0,
          opacity: 1,
          rotation: 0,
          scale,
          duration: 1,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once,
          },
        },
      )
    },
    { scope: ref, dependencies: [delay] },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}