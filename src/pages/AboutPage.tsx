import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { motion, useScroll } from 'framer-motion'
import { Award, Calendar, ExternalLink, Github, Linkedin, MessageCircle, Quote, Radar, Sparkles, Twitter } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EdgeAIChat from '../components/EdgeAIChat'
import Reveal from '../components/Reveal'
import { PageMeta, personJsonLd } from '../lib/seo'
import { CONTACT_EMAIL, FOUNDER } from '../data/content'
import founderImg from '../assets/founder.jpg'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-frost via-mid to-primary"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

const SOCIALS = [
  { label: 'Twitter / X', handle: FOUNDER.socials.twitterHandle, href: FOUNDER.socials.twitter, Icon: Twitter },
  { label: 'LinkedIn', handle: FOUNDER.socials.linkedinHandle, href: FOUNDER.socials.linkedin, Icon: Linkedin },
  { label: 'GitHub', handle: FOUNDER.socials.githubHandle, href: FOUNDER.socials.github, Icon: Github },
]

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const scope = rootRef.current
      if (!scope) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        photoRef.current,
        { rotation: -3, scale: 0.94, opacity: 0 },
        {
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: photoRef.current, start: 'top 82%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  return (
    <div ref={rootRef} className="relative min-h-screen bg-base">
      <PageMeta
        title="About Us — The Founder Behind Edge Agency"
        description={`Edge Agency is founded by ${FOUNDER.name} (${FOUNDER.alias}) — an AI-native agency that takes businesses from experimenting with AI to operating with it. Meet the founder, story and principles.`}
        path="/about"
        jsonLd={personJsonLd()}
      />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        {/* ————— HERO ————— */}
        <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                <Sparkles size={14} className="animate-flow" />
                About the agency
              </span>
              <h1 className="mt-6 max-w-4xl text-5xl font-extrabold uppercase leading-[1.02] tracking-tight text-ink sm:text-7xl">
                The people behind <span className="text-gradient-frost">the edge</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Edge Agency is the AI-native agency that takes businesses from experimenting with AI to operating with
                it — consulting, agents, automation, marketing and custom development. It was built the way every
                serious system should be: by an engineer who works by first principles.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="/#demo"
                  className="btn-glow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04]"
                >
                  Work with us
                  <ExternalLink size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-frost transition-colors duration-300 hover:bg-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ————— THE FOUNDER ————— */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr),minmax(0,1.1fr)] lg:gap-16">
              {/* Portrait */}
              <div ref={photoRef} className="relative mx-auto w-full max-w-md">
                <div className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-primary/35 via-mid/25 to-frost/20 blur-2xl" />
                <div className="glass relative overflow-hidden rounded-[2rem] p-3" style={{ transformStyle: 'preserve-3d' }}>
                  <div className="relative overflow-hidden rounded-[1.6rem] border border-frost/20">
                    <img
                      src={founderImg}
                      alt={`${FOUNDER.name} — Founder & CEO of Edge Agency`}
                      className="aspect-square w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/25 via-transparent to-transparent" />
                  </div>
                  <div className="relative mt-4 flex items-center justify-between px-2 pb-2">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-frost">
                        {FOUNDER.alias} · Founder &amp; CEO
                      </p>
                      <p className="mt-1 text-sm text-muted">{FOUNDER.location}</p>
                    </div>
                    <Quote size={22} className="text-frost/40" />
                  </div>
                </div>
                <div className="relative mt-5 flex flex-wrap items-center justify-center gap-3">
                  {SOCIALS.map(({ label, handle, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${FOUNDER.name} on ${label} (${handle})`}
                      className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-muted transition-colors duration-300 hover:text-frost"
                    >
                      <Icon size={16} className="text-frost" />
                      {handle}
                      <ExternalLink size={12} className="opacity-50 transition-opacity duration-200 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div>
                <Reveal>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                    <Radar size={14} className="animate-flow" />
                    The founder
                  </span>
                  <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[1.05] text-ink sm:text-5xl">
                    {FOUNDER.name.split(' ')[0]}{' '}
                    <span className="text-gradient-frost">{FOUNDER.name.split(' ').slice(1).join(' ')}</span>
                  </h2>
                  <p className="mt-4 text-lg font-semibold tracking-wide text-mid">{FOUNDER.role}</p>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="mt-6 space-y-5 leading-relaxed text-muted">
                    {FOUNDER.bio.map((para) => (
                      <p key={para.slice(0, 32)}>{para}</p>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.14}>
                  <blockquote className="relative mt-8 overflow-hidden rounded-2xl border border-frost/15 bg-white/70 p-6 pl-7">
                    <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-frost to-primary" />
                    <p className="text-lg font-medium italic leading-relaxed text-ink">&ldquo;{FOUNDER.quote}&rdquo;</p>
                    <footer className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-frost">
                      — {FOUNDER.alias}, founder
                    </footer>
                  </blockquote>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {FOUNDER.credentials.map((c) => (
                      <span
                        key={c.label}
                        title={c.note}
                        className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-muted"
                      >
                        <Award size={13} className="shrink-0 text-frost" />
                        {c.label}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ————— MILESTONES ————— */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                <Calendar size={13} className="animate-flow" />
                The path here
              </span>
              <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[1.05] text-ink sm:text-5xl">Milestones</h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FOUNDER.milestones.map((m, i) => (
                <Reveal key={m.title} delay={i * 0.06} as="div">
                  <div className="gradient-card h-full rounded-2xl p-6">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-frost">{m.period}</span>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{m.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ————— PRINCIPLES ————— */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="pointer-events-none absolute -right-32 top-0 h-[380px] w-[380px] rounded-full bg-frost/10 blur-[110px]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                <Radar size={14} className="animate-flow" />
                How we build
              </span>
              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold uppercase leading-[1.05] text-ink sm:text-5xl">
                Principles that ship <span className="text-gradient-frost">results</span>
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {FOUNDER.principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} as="div">
                  <div className="glass h-full rounded-2xl p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-frost">
                      <Sparkles size={18} />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ————— CTA ————— */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
              <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-primary/25 blur-[110px]" />
              <div className="relative text-center">
                <Reveal>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
                    <MessageCircle size={14} className="animate-flow" />
                    Your move
                  </span>
                  <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold uppercase leading-[1.05] text-ink sm:text-5xl">
                    Build the <span className="text-frost text-glow">AI-native</span> business
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
                    Bring us the workflow that costs you the most. We&rsquo;ll map the AI opportunity, size the ROI and
                    hand you the plan — starting with one discovery call.
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href="/#demo"
                      className="btn-glow group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-8 py-4 text-sm font-bold text-white transition-transform duration-300 hover:scale-[1.05]"
                    >
                      Book a discovery call
                      <Sparkles size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="glass inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-frost transition-colors duration-300 hover:bg-white"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <EdgeAIChat />
    </div>
  )
}