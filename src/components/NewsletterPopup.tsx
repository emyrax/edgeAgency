import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, Send, X } from 'lucide-react'

const DISMISS_KEY = 'edge-newsletter-dismissed'
const SUBSCRIBERS_KEY = 'edge-newsletter-subscribers'
const SHOW_AFTER_MS = 10_000

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY) === '1') return
    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [visible])

  const dismiss = () => {
    setVisible(false)
    localStorage.setItem(DISMISS_KEY, '1')
  }

  const subscribe = (e: FormEvent) => {
    e.preventDefault()
    const value = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    try {
      const raw = localStorage.getItem(SUBSCRIBERS_KEY)
      const list: string[] = raw ? JSON.parse(raw) : []
      if (!list.includes(value)) list.push(value)
      localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(list))
    } catch {
      localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify([value]))
    }
    setDone(true)
    setTimeout(dismiss, 2600)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="newsletter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/45 px-4 backdrop-blur-sm"
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-label="Newsletter signup"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative w-full max-w-md rounded-3xl p-7 shadow-[0_24px_80px_rgba(22,51,84,0.35)] sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close newsletter popup"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-primary/10 hover:text-frost"
            >
              <X size={16} />
            </button>

            {done ? (
              <div className="flex flex-col items-center py-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy text-white">
                  <CheckCircle2 size={26} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">You're on the list</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  New articles land in your inbox before anyone else sees them.
                </p>
              </div>
            ) : (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-navy text-white shadow-[0_0_28px_rgba(29,79,143,0.3)]">
                  <Mail size={20} />
                </span>

                <h3 className="mt-5 text-2xl font-extrabold leading-tight text-ink">
                  Be the first to know
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  Enjoying the read? Get every new guide on AI agents, automation and growth
                  delivered straight to your inbox — before it's published anywhere else.
                </p>

                <form onSubmit={subscribe} className="mt-6">
                  <div className="flex items-center gap-2 rounded-full border border-frost/15 bg-white/70 py-1.5 pl-4 pr-1.5 transition-colors focus-within:border-frost/40">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-label="Email address"
                      maxLength={120}
                      className="h-9 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0"
                    />
                    <button
                      type="submit"
                      disabled={!email.trim()}
                      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-navy px-4 text-xs font-bold uppercase tracking-wider text-white transition-transform duration-200 hover:scale-[1.04] disabled:opacity-40 disabled:hover:scale-100"
                    >
                      Subscribe <Send size={12} />
                    </button>
                  </div>
                  {error && <p className="mt-2 pl-4 text-xs font-medium text-red-500">{error}</p>}
                </form>

                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted/60">
                  No spam · Unsubscribe anytime · One email per article
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
