import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

type LandingMotionProps = {
  root: RefObject<HTMLDivElement>
}

export default function LandingMotion({ root }: LandingMotionProps) {
  useGSAP(
    () => {
      const scope = root.current
      if (!scope) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const mm = gsap.matchMedia()
      const splits: SplitText[] = []

      const heroLines = gsap.utils.toArray<HTMLElement>('[data-hero-line]')
      if (heroLines.length) {
        gsap.from(heroLines, {
          yPercent: 110,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power4.out',
          delay: 0.1,
        })
      }

      const heroFades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]')
      if (heroFades.length) {
        gsap.from(heroFades, {
          y: 18,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.35,
        })
      }

      const headings = gsap.utils.toArray<HTMLElement>('[data-split]')
      headings.forEach((heading) => {
        const split = new SplitText(heading, {
          type: 'lines',
          linesClass: 'split-line',
        })
        splits.push(split)
        gsap.from(split.lines, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
          onComplete: () => split.revert(),
        })
      })

      mm.add('(min-width: 1024px)', () => {
        const stage = scope.querySelector<HTMLElement>('[data-hero-stage]')
        const nodes = gsap.utils.toArray<HTMLElement>('[data-hero-node]')
        const core = scope.querySelector<HTMLElement>('[data-hero-core]')
        const ring = scope.querySelector<HTMLElement>('[data-hero-ring]')
        const status = scope.querySelector<HTMLElement>('[data-hero-status]')

        let ringTween: gsap.core.Tween | undefined
        if (ring) {
          ringTween = gsap.to(ring, {
            rotate: 360,
            duration: 55,
            repeat: -1,
            ease: 'none',
            transformOrigin: '50% 50%',
          })
        }

        if (!stage) return

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top 62%',
            end: '+=560',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        timeline
          .from(
            nodes,
            {
              x: (_, element) => Number((element as HTMLElement).dataset.sx ?? 0),
              y: (_, element) => Number((element as HTMLElement).dataset.sy ?? 0),
              scale: 0.9,
              opacity: 0.2,
              stagger: 0.035,
              duration: 1,
              ease: 'power2.out',
            },
            0,
          )
          .from(core, { scale: 0.86, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0)
          .from(status, { y: 12, opacity: 0, duration: 0.4 }, 0.55)

        return () => {
          ringTween?.kill()
          timeline.scrollTrigger?.kill()
          timeline.kill()
        }
      })

      const processSteps = gsap.utils.toArray<HTMLElement>('[data-process-step]')
      processSteps.forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          end: 'bottom 38%',
          onToggle: (self) => step.classList.toggle('is-active', self.isActive),
        })
      })

      const finePointer = window.matchMedia('(pointer: fine)').matches
      const cleanupHover: Array<() => void> = []
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-work-card]').forEach((card) => {
          const pill = card.querySelector<HTMLElement>('.work-follow')
          if (!pill) return

          gsap.set(pill, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.7 })
          const moveX = gsap.quickTo(pill, 'x', { duration: 0.45, ease: 'power3' })
          const moveY = gsap.quickTo(pill, 'y', { duration: 0.45, ease: 'power3' })

          const onMove = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect()
            moveX(event.clientX - rect.left)
            moveY(event.clientY - rect.top)
          }
          const onEnter = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect()
            gsap.set(pill, { x: event.clientX - rect.left, y: event.clientY - rect.top })
            gsap.to(pill, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' })
          }
          const onLeave = () => {
            gsap.to(pill, { opacity: 0, scale: 0.7, duration: 0.25, ease: 'power2.out' })
          }

          card.addEventListener('pointermove', onMove)
          card.addEventListener('pointerenter', onEnter)
          card.addEventListener('pointerleave', onLeave)
          cleanupHover.push(() => {
            card.removeEventListener('pointermove', onMove)
            card.removeEventListener('pointerenter', onEnter)
            card.removeEventListener('pointerleave', onLeave)
          })
        })
      }

      return () => {
        cleanupHover.forEach((cleanup) => cleanup())
        splits.forEach((split) => split.revert())
        mm.revert()
      }
    },
    { scope: root },
  )

  return null
}
