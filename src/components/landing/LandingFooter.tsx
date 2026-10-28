import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FOUNDER } from '../../data/content'
import { FOOTER_COLUMNS } from '../../data/landing'
import logo from '../../assets/logo.jpg'

const SOCIALS = [
  { label: 'X / Twitter', href: FOUNDER.socials.twitter, icon: Twitter },
  { label: 'LinkedIn', href: FOUNDER.socials.linkedin, icon: Linkedin },
  { label: 'GitHub', href: FOUNDER.socials.github, icon: Github },
]

function FooterLink({ href, label }: { href: string; label: string }) {
  const className =
    'group inline-flex items-center gap-1 text-[11.5px] text-muted transition-colors duration-200 hover:text-ink'
  const content = (
    <>
      {label}
      {href.startsWith('http') || href.startsWith('mailto:') ? (
        <ArrowUpRight size={10} className="opacity-0 transition-opacity group-hover:opacity-100" />
      ) : null}
    </>
  )

  if (href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    )
  }
  return (
    <Link to={href} className={className}>
      {content}
    </Link>
  )
}

export default function LandingFooter() {
  return (
    <footer className="border-t border-black/[0.06] bg-[#f5f5f7]">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5" aria-label="The Edge Agent home">
              <img
                src={logo}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-[8px] object-cover ring-1 ring-black/5"
              />
              <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">The Edge Agent</span>
            </Link>
            <p className="mt-4 max-w-xs text-[12px] leading-relaxed text-muted">
              An AI-native agency building the agents, automations and software that let a business operate with less
              manual work.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white text-muted transition-colors hover:border-black/15 hover:text-ink"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/50">
              Lagos, Nigeria · Working remotely
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink/50">{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink/50">Contact</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href="mailto:miracle@theedgeagent.site"
                    className="text-[11.5px] text-muted transition-colors hover:text-ink"
                  >
                    miracle@theedgeagent.site
                  </a>
                </li>
                <li>
                  <Link to="/get-started" className="text-[11.5px] text-muted transition-colors hover:text-ink">
                    Start a project
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[11.5px] text-muted transition-colors hover:text-ink">
                    Meet the founder
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-black/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] text-muted/60">© {new Date().getFullYear()} The Edge Agent. All rights reserved.</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted/40">
            Built like an engineer · Run like an operator
          </p>
        </div>
      </div>
    </footer>
  )
}
