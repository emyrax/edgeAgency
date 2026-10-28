import { motion, useReducedMotion } from 'framer-motion'
import {
  CheckCircle2,
  Circle,
  FileText,
  Inbox,
  KeyRound,
  Loader2,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react'
import { useTypewriter } from '../../hooks/useTypewriter'

const PROMPT = 'Onboard a new VP of Engineering starting Monday'

const NAV = [
  { label: 'Inbox', icon: Inbox },
  { label: 'People', icon: Users },
  { label: 'Automations', icon: Workflow },
  { label: 'Access', icon: KeyRound },
  { label: 'Audit', icon: FileText },
]

const TASKS = [
  {
    title: 'Create Google Workspace account',
    detail: 'People Ops · Google Workspace',
    state: 'done',
    delay: 1.1,
  },
  {
    title: 'Request Okta access — Engineering',
    detail: 'Policy: manager approval required',
    state: 'running',
    delay: 1.35,
  },
  {
    title: 'Provision GitHub and AWS roles',
    detail: 'Queued after approval',
    state: 'queued',
    delay: 1.6,
  },
  {
    title: 'Notify manager in Slack',
    detail: 'Automation · #it-onboarding',
    state: 'queued',
    delay: 1.85,
  },
] as const

function TaskState({ state }: { state: (typeof TASKS)[number]['state'] }) {
  if (state === 'done') {
    return <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600" aria-label="Complete" />
  }
  if (state === 'running') {
    return <Loader2 size={17} className="mt-0.5 shrink-0 animate-spin text-[#2f62a1]" aria-label="Running" />
  }
  return <Circle size={17} className="mt-0.5 shrink-0 text-black/20" aria-label="Queued" />
}

export default function OnboardingConsole() {
  const reduce = useReducedMotion()
  const prompt = useTypewriter(PROMPT, { speed: 26, delay: 800, enabled: !reduce })

  return (
    <div className="relative mx-auto w-full max-w-[1080px]">
      <div className="pointer-events-none absolute -inset-x-10 -top-8 h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,214,235,0.28),transparent_70%)] blur-2xl" />
      <div className="console-shadow relative overflow-hidden rounded-[22px] border border-black/10 bg-white">
        <div className="flex h-11 items-center gap-2 border-b border-black/8 bg-[#fbfbfc] px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex items-center gap-1.5 text-[11px] font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Edge · Onboarding
          </div>
          <span className="ml-auto hidden text-[10px] font-medium uppercase tracking-[0.14em] text-muted sm:block">
            Live workflow
          </span>
        </div>

        <div className="grid lg:grid-cols-[196px_1fr]">
          <aside className="hidden border-r border-black/8 bg-[#fbfbfc] p-3 lg:block">
            <div className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Workspace
            </div>
            <div className="space-y-1">
              {NAV.map(({ label, icon: Icon }, index) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] font-medium ${
                    index === 0 ? 'bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)]' : 'text-muted'
                  }`}
                >
                  <Icon size={14} className={index === 0 ? 'text-[#2f62a1]' : 'text-muted/70'} />
                  {label}
                  {label === 'Inbox' ? (
                    <span className="ml-auto rounded-full bg-[#eaf2fa] px-1.5 py-0.5 text-[9px] font-semibold text-[#2f62a1]">
                      3
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-black/8 bg-white p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-ink">
                <ShieldCheck size={12} className="text-emerald-600" />
                Policy on
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                Admin access needs a human approval before provisioning.
              </p>
            </div>
          </aside>

          <div className="min-w-0 p-4 sm:p-5 lg:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                    Onboard new VP of Engineering
                  </h3>
                  <span className="rounded-full bg-[#eaf2fa] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#2f62a1]">
                    In progress
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted">Start date · Mon, 14 Apr · London</p>
              </div>
              <div className="flex -space-x-1.5">
                {['AO', 'DM', 'PR'].map((initials) => (
                  <span
                    key={initials}
                    className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#e9edf2] text-[8px] font-semibold text-ink"
                  >
                    {initials}
                  </span>
                ))}
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-ink text-[8px] font-semibold text-white">
                  +2
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-xl border border-black/8 bg-[#fbfbfc] px-3 py-2.5">
              <Sparkles size={14} className="shrink-0 text-[#2f62a1]" />
              <span className="truncate text-[11px] text-ink/80">
                {reduce ? PROMPT : prompt.output}
                {!reduce && !prompt.done ? <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-ink" /> : null}
              </span>
            </div>

            <ul className="mt-3 divide-y divide-black/6">
              {TASKS.map((task) => (
                <motion.li
                  key={task.title}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: reduce ? 0 : task.delay, ease: 'easeOut' }}
                  className="flex items-start gap-3 py-2.5"
                >
                  <TaskState state={task.state} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-[12px] font-medium text-ink">{task.title}</span>
                      {task.state === 'running' ? (
                        <span className="rounded-full bg-[#fff6e5] px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#9a6700]">
                          Awaiting approval
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted">{task.detail}</p>
                  </div>
                  {task.state === 'done' ? (
                    <span className="hidden text-[9px] font-medium text-muted sm:block">2m ago</span>
                  ) : null}
                </motion.li>
              ))}
            </ul>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-[#fbfbfc] p-3">
              {[
                ['4', 'tasks'],
                ['2', 'approvals'],
                ['0', 'manual handoffs'],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{value}</div>
                  <div className="text-[9px] uppercase tracking-[0.1em] text-muted">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
