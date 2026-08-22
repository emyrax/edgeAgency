import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { motion, useInView } from 'framer-motion'
import {
  Activity,
  Bot,
  Database,
  Filter,
  Gauge,
  GitBranch,
  Inbox,
  Megaphone,
  MessageCircle,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react'
import { gsap } from '../lib/gsap'
import CountUp from './CountUp'
import Reveal from './Reveal'
import { useTypewriter } from '../hooks/useTypewriter'
import { METRICS } from '../data/content'

const PROMPT = `$ edge deploy --agent "support-lead" --channel whatsapp --kb ./company-handbook`

const TASKS = [
  { label: 'Connect WhatsApp Business', detail: 'verified · webhook live', icon: MessageCircle, status: 'done' },
  { label: 'Ingest knowledge base', detail: 'RAG index · 1,240 docs', icon: Database, status: 'done' },
  { label: 'Wire CRM routing', detail: 'HubSpot pipeline sync', icon: GitBranch, status: 'done' },
  { label: 'Qualification rules', detail: 'budget · timeline · intent', icon: Filter, status: 'done' },
  { label: 'Human escalation path', detail: 'high-value leads → founder inbox', icon: UserCheck, status: 'running' },
  { label: 'Cost guardrails', detail: 'token budget · daily cap', icon: Gauge, status: 'pending' },
]

const SIDEBAR = [
  { label: 'Inbox', icon: Inbox, active: true },
  { label: 'Agents', icon: Bot, active: false },
  { label: 'Automations', icon: Workflow, active: false },
  { label: 'Campaigns', icon: Megaphone, active: false },
]

export default function DashboardDemo() {
  const sectionRef = useRef<HTMLElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)
  const winRef = useRef<HTMLDivElement>(null)
  const winInView = useInView(winRef, { once: true, amount: 0.35 })

  const { output, done } = useTypewriter(PROMPT, { speed: 34, delay: 420, enabled: winInView })

  useGSAP(
    () => {
      const metrics = metricsRef.current
      if (metrics) {
        gsap.fromTo(
          metrics.children,
          { y: 80, opacity: 0, scale: 0.88, rotationX: 24 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotationX: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: 'back.out(1.6)',
            scrollTrigger: { trigger: metrics, start: 'top 86%', once: true },
          },
        )
      }
      if (winRef.current) {
        gsap.fromTo(
          winRef.current,
          { rotationX: 52, opacity: 0, y: -46, transformOrigin: '50% 0%' },
          {
            rotationX: 0,
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: winRef.current, start: 'top 82%', once: true },
          },
        )
      }
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} id="platform" className="relative bg-base/55 py-24 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
            02 · The platform
          </span>
          <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
            Agents in production. <span className="text-frost text-glow">Not slideware.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            One operating layer for agents, automations and growth systems — deployed into the tools you already use,
            monitored and cost-controlled from day one.
          </p>
        </Reveal>

        {/* Metrics grid */}
        <div ref={metricsRef} className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4" style={{ perspective: 900 }}>
          {METRICS.map((m) => (
            <div key={m.label} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <CountUp value={m.value} suffix={m.suffix} className="text-4xl font-extrabold text-frost" />
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-ink">{m.label}</p>
              <p className="mt-1 text-xs text-muted">{m.note}</p>
            </div>
          ))}
        </div>

        {/* Terminal / dashboard mockup */}
        <div className="relative mt-16" style={{ perspective: 1200 }}>
          {/* lid-open glow */}
          <div className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-[radial-gradient(circle_at_50%_0%,rgba(29,79,143,0.12),transparent_65%)] blur-2xl" />

          <div ref={winRef} className="glass relative overflow-hidden rounded-2xl" style={{ transformStyle: 'preserve-3d' }}>
            {/* Title bar */}
            <div className="flex items-center gap-3 border-b border-frost/10 bg-base-deep/60 px-5 py-3">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-lg bg-base/70 px-4 py-1 font-mono text-[11px] text-muted">
                <Sparkles size={12} className="text-frost" />
                the-edge-agent · deploy.run
              </div>
              <span className="hidden items-center gap-1.5 rounded-full border border-frost/20 px-2.5 py-1 font-mono text-[10px] text-frost sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                live
              </span>
            </div>

            <div className="flex min-h-[380px] flex-col sm:flex-row">
              {/* Sidebar */}
              <aside className="flex shrink-0 flex-row gap-1 border-b border-frost/10 bg-base/40 p-3 sm:w-52 sm:flex-col sm:border-b-0 sm:border-r">
                {SIDEBAR.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      item.active ? 'bg-primary/25 text-frost' : 'text-muted hover:bg-frost/5 hover:text-ink'
                    }`}
                  >
                    <item.icon size={15} />
                    {item.label}
                  </div>
                ))}
                <div className="mt-auto hidden items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted sm:flex">
                  <Bot size={15} />
                  Agents 14
                </div>
              </aside>

              {/* Main view */}
              <div className="flex-1 bg-base-deep/30 p-5 sm:p-7">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-frost/20 px-3 py-1 font-mono text-[11px] text-frost">
                    Support Agent
                  </span>
                  <span className="rounded-full border border-mid/40 px-3 py-1 font-mono text-[11px] text-muted">
                    WhatsApp + Web
                  </span>
                  <span className="ml-auto font-mono text-[11px] text-muted">run #1207</span>
                </div>

                {/* Prompt */}
                <div className="rounded-xl border border-frost/10 bg-base/70 px-4 py-3 font-mono text-sm text-frost">
                  <span className="text-emerald-400">$</span>
                  <span className="text-muted">&nbsp;</span>
                  {output}
                  {!done && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-frost/70 align-middle" />}
                </div>

                {/* Automated task rows */}
                <motion.div
                  className="mt-5 flex flex-col gap-2"
                  initial="hidden"
                  animate={done ? 'visible' : 'hidden'}
                  variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
                >
                  {TASKS.map((task) => (
                    <motion.div
                      key={task.label}
                      variants={{
                        hidden: { opacity: 0, y: 16, scale: 0.98 },
                        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: 'easeOut' } },
                      }}
                      className="flex items-center gap-3 rounded-lg border border-frost/10 bg-base/55 px-4 py-2.5"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                          task.status === 'done'
                            ? 'border-frost/30 bg-primary/20 text-frost'
                            : task.status === 'running'
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                              : 'border-frost/10 bg-base/60 text-muted'
                        }`}
                      >
                        <task.icon size={15} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{task.label}</p>
                        <p className="truncate font-mono text-[11px] text-muted">{task.detail}</p>
                      </div>
                      <span
                        className={`ml-auto hidden shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider sm:block ${
                          task.status === 'done'
                            ? 'border-emerald-500/30 text-emerald-300'
                            : task.status === 'running'
                              ? 'animate-pulse border-frost/30 text-frost'
                              : 'border-frost/10 text-muted'
                        }`}
                      >
                        {task.status}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                <div className="mt-5 flex items-center justify-between border-t border-frost/10 pt-4 font-mono text-[11px] text-muted">
                  <span className="flex items-center gap-2">
                    <Activity size={13} className="text-frost" />
                    edge-agent · 14 agents active
                  </span>
                  <span>all times UTC · audit stream on</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}