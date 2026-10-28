import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

export function EdgeagenLogo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 text-white ${className}`} aria-label="edgeagen home">
      <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-white p-[3px] shadow-[0_4px_14px_rgba(34,211,238,0.18)]">
        <img src="/logo.svg" alt="" className="h-full w-full object-contain" />
      </span>
      <span className="font-ea-display text-[22px] font-semibold tracking-[-0.04em]">edgeagen</span>
    </Link>
  )
}

export function CTAButton({
  href,
  children,
  variant = 'primary',
  className = '',
  arrow = true,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  arrow?: boolean
}) {
  const classes = `ea-button ${variant === 'primary' ? 'ea-button-primary' : 'ea-button-ghost'} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow ? <ArrowUpRight size={16} strokeWidth={1.9} /> : null}
    </>
  )

  if (href.startsWith('http') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={classes} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    )
  }

  return (
    <Link to={href} className={classes}>
      {content}
    </Link>
  )
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-ea-orange ${className}`}
    >
      {children}
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`ea-eyebrow ${className}`}>{children}</span>
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="ea-h2 mt-5 text-white">{title}</h2>
      {body ? <div className="mt-5 max-w-2xl text-[15px] leading-7 text-white/58 sm:text-base">{body}</div> : null}
    </div>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'article' | 'li'
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(22px)',
        transition: `opacity 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  )
}

export function Counter({
  value,
  suffix = '',
  decimals = 0,
  className = '',
}: {
  value: number
  suffix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplay(value)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setStarted(true)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  useEffect(() => {
    if (!started) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const duration = 1300
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started, value])

  return (
    <span ref={ref} className={className}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export function CheckMark({ className = '' }: { className?: string }) {
  return (
    <span className={`mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-ea-orange/15 ${className}`}>
      <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <path d="M1.8 5.2 4 7.4 8.3 2.7" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
