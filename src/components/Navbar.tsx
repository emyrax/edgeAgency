import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { NAV_LINKS } from '../data/content'
import logo from '../assets/logo.jpg'

export default function Navbar() {
  const rootRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const menuOpen = useRef(false)
  const [open, setOpen] = useState(false)

  useGSAP(() => {
    const nav = rootRef.current
    if (!nav) return

    const hideTl = gsap.timeline({ paused: true })
    hideTl.to(nav, { yPercent: -118, duration: 0.35, ease: 'power2.out' })

    let last = window.scrollY
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        if (y > last && y > 220 && !menuOpen.current) hideTl.play()
        else hideTl.reverse()
        last = y
      },
    })

    gsap.to(barRef.current, {
      backgroundColor: 'rgba(18, 26, 38, 0.72)',
      boxShadow: '0 10px 40px rgba(2, 6, 12, 0.45)',
      scrollTrigger: {
        trigger: document.body,
        start: 'top 90%',
        end: 'top 12%',
        scrub: 0.6,
      },
    })

    gsap.from('.nav-logo', {
      rotation: -8,
      opacity: 0,
      y: -12,
      duration: 0.9,
      ease: 'back.out(1.6)',
    })
    gsap.from('.nav-item', {
      opacity: 0,
      y: -8,
      stagger: 0.05,
      duration: 0.5,
      ease: 'power2.out',
      delay: 0.2,
    })
  }, { scope: rootRef })

  const openMenu = () => {
    menuOpen.current = true
    setOpen(true)
  }
  const closeMenu = () => {
    menuOpen.current = false
    setOpen(false)
  }

  return (
    <header ref={rootRef} className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div
        ref={barRef}
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-2xl px-4 py-3 sm:px-6"
      >
        <a href="#top" className="nav-logo group flex items-center gap-3">
          <img
            src={logo}
            alt="The Edge Agent logo"
            width={38}
            height={38}
            className="h-9 w-9 rounded-md object-cover"
            style={{ filter: 'drop-shadow(0 0 12px rgba(155,214,235,0.6))' }}
          />
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-[0.22em] text-frost drop-shadow-[0_0_10px_rgba(155,214,235,0.35)]">
              THE EDGE
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.42em] text-muted">A G E N T</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-item group relative px-4 py-2 font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-frost"
            >
              {link.label}
              <ArrowUpRight
                size={13}
                className="mb-1 ml-1 inline-block opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-frost to-primary transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#demo"
            className="btn-glow group hidden items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-5 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
          >
            Get Started
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={open ? closeMenu : openMenu}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-frost lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-3 lg:hidden"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl px-4 py-3 font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:bg-primary/20 hover:text-frost"
              >
                {link.label}
                <ArrowUpRight size={14} className="opacity-50" />
              </a>
            ))}
            <a
              href="#demo"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-navy px-4 py-3 text-sm font-semibold text-white"
            >
              Get Started <ArrowRight size={14} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}