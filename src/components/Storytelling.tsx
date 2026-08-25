import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { CHAPTERS } from '../data/content'
import ChapterVisual from './ChapterVisual'

export default function Storytelling() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true))

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useGSAP(
    () => {
      const scope = sectionRef.current
      const track = trackRef.current
      if (!scope || !track) return

      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.story-card', scope)
        const nums = gsap.utils.toArray<HTMLElement>('.story-num', scope)
        let st: ScrollTrigger | null = null
        let resizeTimer: ReturnType<typeof setTimeout> | undefined

        const build = () => {
          if (st) {
            st.kill()
            st = null
          }
          const dist = Math.max(0, track.scrollWidth - window.innerWidth)
          if (dist <= 0) return

          const W = window.innerWidth
          const tl = gsap.timeline({ defaults: { ease: 'none' } })

          // Track slide: 1 unit = 1px, so every reveal below is locked to the slide.
          tl.to(track, { x: -dist, duration: dist }, 0)

          cards.forEach((card) => {
            const left = card.offsetLeft
            const s = left - W * 0.9
            const e = left - W * 0.6
            if (e <= 0) {
              gsap.set(card, { opacity: 1, rotateY: 0, scale: 1, transformPerspective: 1000 })
              return
            }
            tl.fromTo(
              card,
              { opacity: 0, rotateY: 12, scale: 0.94, transformPerspective: 1000 },
              { opacity: 1, rotateY: 0, scale: 1, duration: e - Math.max(s, 0), ease: 'power2.out', immediateRender: false },
              Math.max(s, 0),
            )
          })

          nums.forEach((num) => {
            const left = num.offsetLeft
            const s = left - W * 0.95
            const e = left - W * 0.7
            if (e <= 0) {
              gsap.set(num, { opacity: 1, x: 0 })
              return
            }
            tl.fromTo(num, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: e - Math.max(s, 0), immediateRender: false }, Math.max(s, 0))
          })

          st = ScrollTrigger.create({
            trigger: scope,
            start: 'top top',
            end: () => `+=${dist}`,
            pin: true,
            scrub: 1,
            animation: tl,
            anticipatePin: 1,
            onUpdate: (self) => {
              setActive(Math.min(CHAPTERS.length - 1, Math.max(0, Math.round(self.progress * (CHAPTERS.length - 1)))))
            },
          })
          stRef.current = st
        }

        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth)

        if (bgRef.current) {
          gsap.fromTo(
            bgRef.current,
            { xPercent: 16 },
            {
              xPercent: -16,
              ease: 'none',
              scrollTrigger: {
                trigger: scope,
                start: 'top top',
                end: () => `+=${getDist()}`,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          )
        }

        // Initial hidden states, then build against settled layout.
        gsap.set(cards, { opacity: 0, rotateY: 12, scale: 0.94, transformPerspective: 1000 })
        requestAnimationFrame(() => {
          build()
          ScrollTrigger.refresh()
        })

        const onLoad = () => {
          build()
          ScrollTrigger.refresh()
        }
        const onResize = () => {
          clearTimeout(resizeTimer)
          resizeTimer = setTimeout(onLoad, 150)
        }
        if (document.readyState === 'complete') {
          document.fonts?.ready.then(onLoad).catch(() => {})
        } else {
          window.addEventListener('load', onLoad)
          document.fonts?.ready.then(onLoad).catch(() => {})
        }

        return () => {
          clearTimeout(resizeTimer)
          window.removeEventListener('load', onLoad)
          if (st) {
            st.kill()
            st = null
          }
          stRef.current = null
        }
      })

      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('.story-card', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { y: 64, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            },
          )
        })
        gsap.utils.toArray<HTMLElement>('.story-kicker', scope).forEach((el) => {
          gsap.fromTo(
            el,
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } },
          )
        })
      })

      return () => {
        mm.revert()
        stRef.current = null
      }
    },
    { scope: sectionRef, dependencies: [] },
  )

  const goToChapter = (i: number) => {
    setActive(i)
    if (window.innerWidth < 1024) {
      sectionRef.current?.querySelector(`[data-chapter="${i}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const st = stRef.current
    if (!st) return
    const p = i / (CHAPTERS.length - 1)
    const dest = st.start + p * (st.end - st.start)
    gsap.to(window, { scrollTo: dest, duration: 1.1, ease: 'power2.out', overwrite: 'auto' })
  }

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="story-section relative bg-base/45 py-16 backdrop-blur-[2px] lg:h-[min(100svh,46rem)] lg:overflow-hidden lg:py-0"
    >
      {/* Giant scrolling background line */}
      <div
        ref={bgRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-full items-center justify-center overflow-hidden whitespace-nowrap font-extrabold uppercase lg:flex"
        style={{ fontSize: 'clamp(4rem, 10vw, 9.5rem)', WebkitTextStroke: '1px rgba(22,51,84,0.12)', color: 'transparent' }}
      >
        INTELLIGENT SOLUTIONS FOR MODERN BRANDS
      </div>

      <div ref={trackRef} className="relative z-10 flex flex-col gap-8 px-6 sm:px-10 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-16">
        {CHAPTERS.map((chapter, i) => {
          const isCardActive = isDesktop ? active === i : true
          return (
          <article
            key={chapter.n}
            data-chapter={i}
            className="story-card group relative w-full shrink-0 sm:w-[min(85vw,540px)] lg:w-[min(76vw,540px)]"
            style={{ perspective: 1000 }}
          >
            <div
              className="pointer-events-none absolute -inset-8 rounded-[2rem] opacity-40 blur-3xl transition-opacity duration-500"
              style={{ background: `radial-gradient(circle, ${chapter.accent}33, transparent 70%)`, opacity: isCardActive ? 0.9 : 0.4 }}
            />
            <div className="glass relative overflow-hidden rounded-3xl p-7 transition-colors duration-500 lg:p-8">
              <div
                className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-frost/40 to-transparent"
                 style={{ opacity: isCardActive ? 1 : 0.35 }}
              />
              <div className="flex items-center justify-between">
                <span className="story-kicker font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                  {chapter.kicker}
                </span>
                <span
                  className="story-num font-mono text-5xl font-bold"
                  style={{ color: isCardActive ? chapter.accent : 'rgba(22,51,84,0.18)' }}
                >
                  {chapter.n}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold uppercase leading-tight text-ink transition-colors duration-500"
                style={isCardActive ? { textShadow: `0 0 28px ${chapter.accent}55` } : undefined}
              >
                {chapter.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{chapter.blurb}</p>

              {chapter.writeup && (
                <ul className="mt-4 space-y-2">
                  {chapter.writeup.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm leading-snug text-muted">
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full transition-all duration-500"
                        style={{
                          background: isCardActive ? chapter.accent : 'rgba(22,51,84,0.25)',
                          boxShadow: isCardActive ? `0 0 8px ${chapter.accent}66` : 'none',
                        }}
                      />
                      <span className={isCardActive ? 'text-frost/85' : undefined}>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

              {chapter.visual && (isDesktop ? active === i : true) && <ChapterVisual visual={chapter.visual} accent={chapter.accent} />}

              <div className="mt-6 flex items-end justify-between border-t border-frost/10 pt-5">
                <div>
                  <div className="font-mono text-xl font-bold text-frost sm:text-2xl">{chapter.statLine}</div>
                  <p className="mt-1 text-xs text-muted">{chapter.statNote}</p>
                </div>
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-frost/20 text-frost transition-transform duration-500 group-hover:rotate-45"
                  style={{ background: isCardActive ? `${chapter.accent}1f` : undefined }}
                >
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </article>
          )
        })}

        {/* Closing card */}
        <article className="glass relative w-full shrink-0 rounded-3xl p-7 sm:w-[min(85vw,540px)] lg:w-[min(76vw,540px)] lg:p-8">
          <div className="flex h-full flex-col justify-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">The pitch</span>
            <h3 className="mt-5 text-3xl font-extrabold uppercase leading-tight text-frost text-glow">
              Hand us your costliest process.
            </h3>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              We&rsquo;ll map the AI opportunity, automate it, and prove the ROI. Book one discovery call — you&rsquo;ll
              leave with a plan, not a pitch deck.
            </p>
            <a
              href="#demo"
              className="btn-glow mt-8 inline-flex w-fit items-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-navy px-7 py-3.5 text-sm font-bold text-white"
            >
              Book a discovery call <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      </div>

      {/* Chapter progress rail — clickable on all breakpoints */}
      <div className="sticky bottom-4 z-20 mx-auto mt-8 flex w-fit max-w-[calc(100vw-2rem)] items-center gap-1.5 overflow-x-auto rounded-full border border-frost/10 bg-base/70 px-3 py-2 backdrop-blur-md [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:absolute lg:bottom-8 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:gap-2 lg:overflow-visible lg:px-4">
        {CHAPTERS.map((chapter, i) => (
          <button
            key={chapter.n}
            type="button"
            onClick={() => goToChapter(i)}
            aria-label={`Go to chapter ${chapter.n}: ${chapter.kicker}`}
            aria-current={active === i ? 'true' : undefined}
            className="group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-125"
          >
            <span
              className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-frost/15 bg-base-deep/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-frost opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:block"
              style={{ filter: 'drop-shadow(0 4px 12px rgba(22,33,58,0.18))' }}
            >
              {chapter.n} · {chapter.kicker}
            </span>
            <span
              className="block h-2 rounded-full transition-all duration-500"
              style={{
                width: active === i ? 24 : 8,
                background: active === i ? chapter.accent : 'rgba(22,51,84,0.25)',
                boxShadow: active === i ? `0 0 14px ${chapter.accent}66` : 'none',
              }}
            />
          </button>
        ))}
      </div>
    </section>
  )
}