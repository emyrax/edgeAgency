import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { RefObject } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

type Props = {
  root: RefObject<HTMLDivElement | null>
}

export function ValinoMotion({ root }: Props) {
  useGSAP(
    () => {
      const scope = root.current
      if (!scope) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const q = <T extends Element>(selector: string) =>
        Array.from(scope.querySelectorAll<T>(selector))

      const heroLines = q<HTMLElement>('[data-v-hero-line]')
      const heroFades = q<HTMLElement>('[data-v-hero-fade]')
      const portrait = scope.querySelector<HTMLElement>('[data-v-portrait]')

      const intro = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      if (heroLines.length) {
        intro.from(
          heroLines,
          {
            yPercent: 115,
            opacity: 0,
            duration: 1.05,
            stagger: 0.085,
            ease: 'power4.out',
          },
          0,
        )
      }

      if (portrait) {
        intro.from(
          portrait,
          {
            opacity: 0,
            scale: 1.06,
            duration: 1.15,
            ease: 'power3.out',
          },
          0.08,
        )
      }

      if (heroFades.length) {
        intro.from(
          heroFades,
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.075,
          },
          0.34,
        )
      }

      const splits: SplitText[] = []

      q<HTMLElement>('[data-v-split]').forEach((heading) => {
        const split = new SplitText(heading, {
          type: 'lines',
          linesClass: 'v-split-line',
        })
        splits.push(split)

        gsap.from(split.lines, {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
          onComplete: () => split.revert(),
        })
      })

      q<HTMLElement>('[data-v-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
          onComplete: () => gsap.set(element, { clearProps: 'transform,opacity' }),
        })
      })

      const moduleList = scope.querySelector<HTMLElement>('[data-v-module-list]')
      const moduleProgress = scope.querySelector<HTMLElement>('[data-v-progress]')

      if (moduleList && moduleProgress) {
        gsap.fromTo(
          moduleProgress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: moduleList,
              start: 'top 72%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          },
        )
      }

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      const refreshTimer = window.setTimeout(refresh, 500)

      return () => {
        window.clearTimeout(refreshTimer)
        window.removeEventListener('load', refresh)
        splits.forEach((split) => split.revert())
      }
    },
    { scope: root },
  )

  return null
}
