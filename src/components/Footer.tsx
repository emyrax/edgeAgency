import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react'
import { gsap } from '../lib/gsap'
import Reveal from './Reveal'
import { FOOTER_LINKS } from '../data/content'
import logo from '../assets/logo.jpg'

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (wordRef.current) {
        gsap.fromTo(
          wordRef.current,
          { xPercent: -6 },
          {
            xPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: footerRef.current, start: 'top bottom', end: 'bottom bottom', scrub: 1 },
          },
        )
      }
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current.querySelector('.footer-line'),
          { scaleX: 0 },
          { scaleX: 1, ease: 'power2.out', scrollTrigger: { trigger: footerRef.current, start: 'top 90%', once: true } },
        )
      }
    },
    { scope: footerRef },
  )

  return (
    <footer ref={footerRef} className="relative overflow-hidden bg-base-deep/80 pb-10 pt-20 backdrop-blur-[2px]">
      <div
        ref={wordRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap font-extrabold uppercase opacity-[0.05]"
        style={{ fontSize: 'clamp(3.5rem, 12vw, 10rem)', color: '#9bd6eb' }}
      >
        The Edge Agent
      </div>

      <div className="footer-line origin-left mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-frost/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="The Edge Agent"
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
                style={{ filter: 'drop-shadow(0 0 12px rgba(155,214,235,0.5))' }}
              />
              <span className="text-sm font-bold tracking-[0.22em] text-frost">THE EDGE AGENT</span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-muted">
              The AI-native agency taking businesses from experimenting with AI to operating with it — consulting,
              agents, automation, marketing and custom development.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:text-frost"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link, i) => (
                  <li key={link}>
                    <Reveal as="div" delay={i * 0.05} y={16}>
                      <a
                        href="#top"
                        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-frost"
                      >
                        {link}
                        <ArrowUpRight size={13} className="opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-frost/10 pt-6 font-mono text-[11px] text-muted sm:flex-row">
          <span>© 2026 The Edge Agent — Build the AI-native business.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Systems shipping · ROI measured
          </span>
        </div>
      </div>
    </footer>
  )
}