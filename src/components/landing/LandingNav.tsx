import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LANDING_NAV } from '../../data/landing'
import logo from '../../assets/logo.jpg'

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const light = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          light
            ? 'border-b border-black/[0.07] bg-[#f5f5f7]/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5"
            aria-label="The Edge Agent home"
            onClick={() => setOpen(false)}
          >
            <img
              src={logo}
              alt=""
              width={30}
              height={30}
              className="h-[30px] w-[30px] rounded-[7px] object-cover ring-1 ring-black/5"
            />
            <span
              className={`text-[13px] font-semibold tracking-[-0.01em] transition-colors ${
                light ? 'text-ink' : 'text-white'
              }`}
            >
              The Edge Agent
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {LANDING_NAV.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[12.5px] font-medium transition-colors duration-200 ${
                  light ? 'text-muted hover:text-ink' : 'text-white/55 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/get-started"
              className={`group hidden items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all duration-200 sm:inline-flex ${
                light
                  ? 'bg-ink text-white hover:bg-[#2f62a1]'
                  : 'bg-white text-[#111722] hover:bg-[#eaf2fa]'
              }`}
            >
              Start a project
              <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-expanded={open}
              aria-controls="landing-mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors lg:hidden ${
                light ? 'text-ink hover:bg-black/5' : 'text-white hover:bg-white/10'
              }`}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="landing-mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-black/8 bg-white/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            {LANDING_NAV.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-black/[0.04]"
              >
                {link.label}
                <ArrowRight size={14} className="text-muted" />
              </a>
            ))}
            <Link
              to="/get-started"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white"
            >
              Start a project <ArrowRight size={14} />
            </Link>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
