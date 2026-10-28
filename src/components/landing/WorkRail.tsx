import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, FileText, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { REFERENCE_WORK, type ReferenceWork } from '../../data/landing'
import SectionHead from './SectionHead'

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin)

function WorkVisual({ kind }: { kind: ReferenceWork['kind'] }) {
  if (kind === 'support') {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Support agent</span>
          <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[8px] font-semibold text-emerald-300">
            <span className="h-1 w-1 rounded-full bg-emerald-400" /> live
          </span>
        </div>
        <div className="space-y-2">
          <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-sm bg-white/10 px-3 py-2 text-[10px] leading-relaxed text-white/70">
            My invoice is wrong. Can you fix it?
          </div>
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#2f62a1]/25 px-3 py-2 text-[10px] leading-relaxed text-white/80">
            I found the duplicate charge. I can refund it and update the invoice — approval needed before I send.
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[8px] text-white/45">
          <ShieldCheck size={10} className="text-[#9bd6eb]" /> Human approval gate · policy grounded
        </div>
      </div>
    )
  }

  if (kind === 'pipeline') {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Lead pipeline</span>
          <span className="text-[8px] text-white/30">4 routed today</span>
        </div>
        <div className="space-y-1.5">
          {[
            ['Adaeze O.', 'Enterprise', 'Routed · 2m'],
            ['Marcus L.', 'Mid-market', 'Qualified · 1m'],
            ['Priya R.', 'Startup', 'Replied · 40s'],
          ].map(([name, segment, status]) => (
            <div key={name} className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-2">
              <span className="h-5 w-5 rounded-full bg-[#9bd6eb]/15 text-center text-[7px] leading-5 text-[#9bd6eb]">
                {name.slice(0, 1)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[9px] font-medium text-white/75">{name}</span>
                <span className="block text-[7px] text-white/30">{segment}</span>
              </span>
              <span className="text-[7px] font-medium text-emerald-300">{status}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[8px] text-white/35">
          <Sparkles size={10} className="text-[#9bd6eb]" /> CRM + WhatsApp, updated in one pass
        </div>
      </div>
    )
  }

  if (kind === 'onboarding') {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Edge Onboarding</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/50">day one</span>
        </div>
        <div className="space-y-1.5">
          {[
            ['Google Workspace account', true],
            ['Okta access · manager approval', true],
            ['GitHub + AWS roles', false],
            ['Slack intro + manager note', false],
          ].map(([label, done]) => (
            <div key={String(label)} className="flex items-center gap-2 text-[9px]">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  done ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300' : 'border-white/15 text-white/20'
                }`}
              >
                {done ? <Check size={9} /> : null}
              </span>
              <span className={done ? 'text-white/65' : 'text-white/35'}>{label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[8px] text-white/40">
          <span>Audit trail on</span>
          <span className="text-[#9bd6eb]">4 / 4 logged</span>
        </div>
      </div>
    )
  }

  if (kind === 'documents') {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Document pipeline</span>
          <FileText size={12} className="text-[#9bd6eb]/70" />
        </div>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-2">
          <div className="space-y-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            {[80, 60, 90, 45, 70].map((width, index) => (
              <span key={index} className="block h-1 rounded-full bg-white/15" style={{ width: `${width}%` }} />
            ))}
            <span className="mt-2 block h-1 w-1/2 rounded-full bg-[#9bd6eb]/40" />
          </div>
          <div className="space-y-1.5">
            {[
              ['Vendor', 'Northstar'],
              ['Total', '€12,400'],
              ['Due', '14 May'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
                <span className="block text-[7px] uppercase tracking-[0.1em] text-white/25">{label}</span>
                <span className="block text-[9px] font-medium text-white/70">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[8px] text-white/35">
          <Sparkles size={10} className="text-[#9bd6eb]" /> Extracted, validated, synced
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/35">Content engine</span>
        <span className="text-[8px] text-emerald-300">compounding</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div
            key={index}
            className={`rounded-lg border border-white/[0.07] p-2 ${
              index === 0 ? 'col-span-2 bg-[#2f62a1]/20' : 'bg-white/[0.035]'
            }`}
          >
            <span className="block h-1 w-2/3 rounded-full bg-white/20" />
            <span className="mt-1.5 block h-1 w-full rounded-full bg-white/10" />
            <span className="mt-1 block h-1 w-3/4 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[8px] text-white/35">
        <span>1 idea → 9 assets</span>
        <span className="text-[#9bd6eb]">AI SEO wired in</span>
      </div>
    </div>
  )
}

export default function WorkRail() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [canDrag, setCanDrag] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const update = () => setCanDrag(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useGSAP(
    () => {
      if (!canDrag) return
      const viewport = viewportRef.current
      const track = trackRef.current
      if (!viewport || !track) return

      const bounds = () => ({ minX: Math.min(0, viewport.clientWidth - track.scrollWidth), maxX: 0 })
      const [draggable] = Draggable.create(track, {
        type: 'x',
        bounds: bounds(),
        inertia: true,
        edgeResistance: 0.85,
        dragResistance: 0.08,
        allowNativeTouchScrolling: false,
        onPress: () => track.classList.add('is-dragging'),
        onRelease: () => track.classList.remove('is-dragging'),
      })

      const onResize = () => draggable.applyBounds(bounds())
      window.addEventListener('resize', onResize)
      return () => {
        window.removeEventListener('resize', onResize)
        draggable.kill()
        gsap.set(track, { clearProps: 'transform' })
      }
    },
    { scope: sectionRef, dependencies: [canDrag] },
  )

  const move = (direction: 1 | -1) => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    if (!canDrag) {
      viewport.scrollBy({ left: direction * 360, behavior: 'smooth' })
      return
    }
    const current = Number(gsap.getProperty(track, 'x')) || 0
    const min = Math.min(0, viewport.clientWidth - track.scrollWidth)
    gsap.to(track, {
      x: gsap.utils.clamp(min, 0, current - direction * 420),
      duration: 0.55,
      ease: 'power3.out',
    })
  }

  return (
    <section ref={sectionRef} id="work" className="relative overflow-hidden border-y border-black/[0.06] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            kicker="Reference work"
            title="Work that removes work."
            description="Representative systems we design and build — described by pattern, not dressed up as client logos. Every one starts with a real workflow and a measurable before/after."
          />
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous reference work"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink transition-colors hover:bg-[#f5f5f7]"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next reference work"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink transition-colors hover:bg-[#f5f5f7]"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          className={`no-scrollbar mt-10 ${canDrag ? 'overflow-hidden' : 'overflow-x-auto'}`}
        >
          <div ref={trackRef} className="flex w-max gap-4 pb-2">
            {REFERENCE_WORK.map((work) => (
              <Link
                key={work.id}
                to={`/get-started?service=${work.service}`}
                data-work-card
                className="group relative flex w-[310px] shrink-0 flex-col overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#f5f5f7] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-24px_rgba(17,23,34,0.28)] sm:w-[370px] lg:w-[400px]"
              >
                <span className="work-follow pointer-events-none absolute left-0 top-0 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[10.5px] font-semibold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                  Scope this <ArrowUpRight size={12} />
                </span>

                <div className="relative h-[210px] overflow-hidden bg-[#111722]">
                  <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-50" aria-hidden />
                  <div className="relative h-full">
                    <WorkVisual kind={work.kind} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">{work.category}</span>
                    <span className="font-mono text-[9px] text-muted/50">{work.index}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[23px] font-semibold leading-tight tracking-[-0.04em] text-ink">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{work.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {work.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[9.5px] font-medium text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[10.5px] text-muted/70">
          Drag or use the arrows. These are build patterns, not client claims.
        </p>
      </div>
    </section>
  )
}
