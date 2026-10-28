import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ValinoWordmark } from './ValinoWordmark'

const LINKS = [
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function ValinoNav({ onEnroll }: { onEnroll: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`v-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="v-container">
        <div className="v-nav-inner">
          <ValinoWordmark />

          <nav className="v-nav-links" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="v-nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <button type="button" className="v-button v-button-primary v-nav-cta" onClick={onEnroll}>
            Enroll now
            <ArrowUpRight size={15} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="v-nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="valino-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="valino-mobile-menu"
            className="v-mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <nav aria-label="Mobile">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="v-mobile-menu-link"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight size={16} className="text-white/40" />
                </a>
              ))}
              <div className="v-mobile-menu-cta">
                <button
                  type="button"
                  className="v-button v-button-primary v-button-block"
                  onClick={() => {
                    setOpen(false)
                    onEnroll()
                  }}
                >
                  Enroll now
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
