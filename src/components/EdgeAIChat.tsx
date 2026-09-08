import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react'
import { answerQuestion } from '../lib/chatEngine'
import { askGemini, checkGeminiHealth, type ChatTurn, type GeminiHealth } from '../lib/gemini'
import { CONFIDENTIAL_REPLY, isConfidential } from '../lib/guardrails'
import { QUICK_QUESTIONS } from '../data/knowledge'

type Msg = {
  id: number
  role: 'user' | 'bot'
  text: string
  offline?: boolean
  cta?: { label: string; href: string }
}

const GREETING_ID = -1

export default function EdgeAIChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: GREETING_ID,
      role: 'bot',
      text: "Hi! I'm EDGE AI — The Edge Agent's virtual assistant. Ask me anything about our services, process, pricing or security, or tap a question below.",
    },
  ])

  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const msgsRef = useRef(messages)
  const uidRef = useRef(0)

  const [health, setHealth] = useState<GeminiHealth>({
    state: 'checking',
    label: 'checking…',
  })

  useEffect(() => {
    void checkGeminiHealth().then(setHealth)
  }, [])

  useEffect(() => {
    msgsRef.current = messages
  }, [messages])

  useEffect(() => {
    const openHandler = () => setOpen(true)
    window.addEventListener('edge-ai:open', openHandler)
    return () => window.removeEventListener('edge-ai:open', openHandler)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    if (window.innerWidth < 640) document.body.style.overflow = 'hidden'
    const t = setTimeout(() => inputRef.current?.focus(), 250)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking])

  const goCta = (href: string) => {
    setOpen(false)
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200)
  }

  const pushBot = (msg: Omit<Msg, 'id'>) => {
    uidRef.current += 1
    setMessages((prev) => [...prev, { ...msg, id: uidRef.current }])
  }

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || thinking) return
    uidRef.current += 1
    const userMsg: Msg = { id: uidRef.current, role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setThinking(true)

    try {
      // Guardrail: refuse confidential/internal questions before any engine runs
      if (isConfidential(text)) {
        await new Promise((r) => setTimeout(r, 450))
        pushBot({
          role: 'bot',
          text: CONFIDENTIAL_REPLY.text,
          cta: CONFIDENTIAL_REPLY.cta,
          offline: health.state !== 'ok',
        })
        return
      }
      const history: ChatTurn[] = msgsRef.current
        .filter((m) => m.id !== GREETING_ID)
        .map((m) => ({ role: m.role, text: m.text }))
      const reply = await askGemini(history, text)
      pushBot({ role: 'bot', text: reply.text, cta: reply.cta, offline: false })
    } catch (err) {
      console.error('[EDGE AI] Gemini unavailable — fell back to the local knowledge base.', err)
      await new Promise((r) => setTimeout(r, 550))
      const ans = answerQuestion(text)
      pushBot({ role: 'bot', text: ans.text, cta: ans.cta, offline: true })
    } finally {
      setThinking(false)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void send(input)
  }

  const healthDot =
    health.state === 'ok' ? 'bg-emerald-400' : health.state === 'degraded' ? 'bg-red-400' : 'bg-amber-400'

  const statusLine =
    health.state === 'ok'
      ? 'Gemini live'
      : health.state === 'degraded'
        ? 'AI offline — using knowledge base'
        : 'built-in knowledge base'

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Chat with EDGE AI"
        className="fixed z-[65] flex items-center gap-2.5 rounded-full border border-white/40 bg-gradient-to-r from-primary to-navy px-4 py-3.5 text-white shadow-[0_12px_34px_rgba(29,79,143,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95 [bottom:calc(1rem+env(safe-area-inset-bottom))] [right:calc(1rem+env(safe-area-inset-right))] sm:bottom-6 sm:right-6"
      >
        <span className="pulse-ring relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
          <Sparkles size={14} />
        </span>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.22em]">EDGE&nbsp;AI</span>
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <div className="pointer-events-none fixed inset-0 z-[80]">
            <div className="absolute inset-0" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="EDGE AI chat"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              className="panel pointer-events-auto absolute inset-x-0 bottom-0 top-0 flex w-full flex-col overflow-hidden !bg-base/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(22,33,58,0.35)] sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[600px] sm:max-h-[calc(100vh-7rem)] sm:w-[400px] sm:rounded-3xl sm:border sm:border-frost/15 lg:right-8"
            >
              {/* Header */}
              <div className="flex items-center gap-3 border-b border-frost/10 bg-gradient-to-r from-primary/15 via-mid/10 to-transparent px-4 pb-3.5 pt-[calc(0.875rem+env(safe-area-inset-top))] sm:pt-3.5">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-navy text-white">
                  <Sparkles size={16} />
                  <span
                    title={health.detail ?? statusLine}
                    className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white ${healthDot}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-sm font-bold tracking-[0.18em] text-ink">EDGE AI</p>
                  <p className="truncate text-[11px] text-muted">{statusLine}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:text-frost"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="chat-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={
                        m.role === 'user'
                          ? 'max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-primary to-navy px-4 py-2.5 text-white'
                          : 'glass max-w-[90%] rounded-2xl rounded-bl-md px-4 py-2.5 text-ink'
                      }
                    >
                      <p className="whitespace-pre-line text-sm leading-relaxed">{m.text}</p>
                      {m.cta && (
                        <button
                          type="button"
                          onClick={() => goCta(m.cta!.href)}
                          className="btn-glow mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-navy px-3.5 py-1.5 text-[11px] font-bold text-white transition-transform duration-200 hover:scale-[1.04]"
                        >
                          {m.cta.label}
                          <ArrowUpRight size={12} />
                        </button>
                      )}
                      {m.offline && (
                        <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-wider text-muted/70">
                          answered locally · knowledge base
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                {thinking && (
                  <div className="flex justify-start">
                    <div className="glass flex items-center gap-1.5 rounded-2xl rounded-bl-md px-4 py-3" aria-label="EDGE AI is typing">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-frost" style={{ animationDelay: `${i * 0.18}s` }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick questions */}
              {messages.length <= 2 && (
                <div className="chat-scroll flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void send(q)}
                      disabled={thinking}
                      className="shrink-0 whitespace-nowrap rounded-full border border-frost/20 bg-white/60 px-3.5 py-2 text-[11px] font-semibold text-muted transition-all duration-200 hover:border-frost/45 hover:text-frost disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Composer */}
              <form onSubmit={onSubmit} className="border-t border-frost/10 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3">
                <div className="flex items-center gap-2 rounded-full border border-frost/10 bg-white/60 py-1.5 pl-4 pr-1.5 transition-colors">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, pricing, process…"
                    aria-label="Message EDGE AI"
                    maxLength={600}
                    className="h-9 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || thinking}
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-primary to-navy text-white transition-transform duration-200 hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
                  >
                    <Send size={15} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
