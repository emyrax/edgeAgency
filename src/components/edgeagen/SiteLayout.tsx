import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { EdgeagenLogo, CTAButton } from './Brand'
import { BRAND, FOOTER_GROUPS, NAV_LINKS } from '../../data/edgeagen'

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header className="ea-nav sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto w-full max-w-[1000px]">
        <div className={`ea-nav-shell ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
          <div className="relative flex h-[58px] items-center gap-3 px-3 sm:px-4">
            <EdgeagenLogo />

            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 min-[900px]:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const active = location.pathname === link.href || location.pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      active ? 'bg-white/[0.09] text-white' : 'text-white/58 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="ml-auto hidden items-center gap-2 min-[900px]:flex">
              <Link
                to="/contact-us"
                className="hidden h-9 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold text-white/66 transition-colors hover:text-white min-[1100px]:inline-flex"
              >
                Talk to an Expert
                <ArrowUpRight size={13} />
              </Link>
              <CTAButton href="/book-a-demo" className="h-9 px-4 text-[12.5px]">
                Start for free
              </CTAButton>
            </div>

            <button
              type="button"
              className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-white min-[900px]:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        <div className={`ea-nav-mobile min-[900px]:hidden ${open ? 'is-open' : ''}`}>
          <nav className="flex flex-col p-4" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="border-b border-white/[0.07] py-3 font-ea-display text-xl tracking-[-0.03em] text-white/82"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact-us" className="border-b border-white/[0.07] py-3 font-ea-display text-xl tracking-[-0.03em] text-white/82">
              Talk to an Expert
            </Link>
            <div className="mt-4 flex flex-col gap-2">
              <CTAButton href="/book-a-demo" className="w-full">
                Start for free
              </CTAButton>
              <CTAButton href="/contact-us" variant="ghost" className="w-full">
                Contact us
              </CTAButton>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070707]">
      <div className="ea-container py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <EdgeagenLogo />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/45">{BRAND.description}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-medium text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
              Infrastructure for AI-first commerce
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className="text-sm text-white/62 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-[12px] text-white/34 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} edgeagen. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="transition-colors hover:text-white/70">
              Privacy
            </Link>
            <Link to="/legal" className="transition-colors hover:text-white/70">
              Terms
            </Link>
            <Link to="/faqs" className="transition-colors hover:text-white/70">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function SiteLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.body.classList.add('edgeagen-body')
    return () => document.body.classList.remove('edgeagen-body')
  }, [])

  return (
    <div className="edgeagen-root">
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}
