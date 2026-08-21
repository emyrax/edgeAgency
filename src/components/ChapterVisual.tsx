import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Bolt, Rocket, Scale, Workflow } from 'lucide-react'
import type { Chapter } from '../data/content'

type Props = {
  visual: NonNullable<Chapter['visual']>
  accent: string
}

const TICKER_ROWS = [
  { label: 'gh: prod-deploy', w: 86 },
  { label: 'okta: saml-sso', w: 62 },
  { label: 'vpn: corp-wifi', w: 74 },
  { label: 'slack: #incidents', w: 40 },
]

const PIPELINE = ['Create', 'Review', 'Approve', 'Provision']

function TickerVisual({ accent }: { accent: string }) {
  return (
    <div className="relative mt-5 h-[98px] overflow-hidden rounded-xl border border-frost/10 bg-base/55 p-3">
      <span className="absolute right-2 top-2 rounded-full border border-frost/20 bg-primary/20 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-frost">
        1,204 /mo
      </span>
      <div className="mt-1.5 space-y-1.5">
        {TICKER_ROWS.map((row, i) => (
          <div key={row.label} className="flex items-center gap-2">
            <span className="w-28 shrink-0 truncate font-mono text-[10px] text-muted">{row.label}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-primary/20">
              <motion.div
                className="h-full rounded-full"
                style={{ background: accent }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: row.w / 100 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.14, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PipelineVisual({ accent }: { accent: string }) {
  return (
    <div
      className="relative mt-5 h-[86px] rounded-xl border border-frost/10 bg-base/55 px-3"
      style={{ '--visual-accent': accent } as CSSProperties}
    >
      <div className="absolute left-[10%] right-[10%] top-[22px] h-px bg-frost/10" />
      <div className="flex h-full items-start justify-between">
        {PIPELINE.map((step, i) => {
          const stuck = i === 2
          return (
            <div key={step} className="relative flex flex-col items-center gap-2 pt-[10px]">
              <span
                className="relative flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px]"
                style={{
                  borderColor: stuck ? '#f59e0b' : 'rgba(155,214,235,0.25)',
                  background: stuck ? 'rgba(245,158,11,0.16)' : 'rgba(28,34,47,0.6)',
                  color: stuck ? '#fbbf24' : '#a1b0b6',
                }}
              >
                {i + 1}
                {stuck && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/70" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                  </span>
                )}
              </span>
              <span
                className="font-mono text-[9px] uppercase tracking-wider"
                style={{ color: stuck ? '#fbbf24' : '#7b8c98' }}
              >
                {step}
              </span>
              {stuck && (
                <span className="absolute -bottom-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-amber-300">
                  48h+
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AgentsVisual({ accent }: { accent: string }) {
  return (
    <div className="relative mt-5 h-[86px] rounded-xl border border-frost/10 bg-base/55">
      <svg viewBox="0 0 200 86" className="h-full w-full" aria-hidden>
        <g stroke="rgba(155,214,235,0.18)" strokeWidth="1">
          <line x1="34" y1="43" x2="98" y2="16" />
          <line x1="34" y1="43" x2="98" y2="70" />
          <line x1="34" y1="43" x2="128" y2="43" />
          <line x1="128" y1="43" x2="186" y2="20" />
          <line x1="128" y1="43" x2="186" y2="66" />
        </g>
        <g>
          <circle cx="34" cy="43" r="11" opacity="0.25" style={{ fill: accent }} className="animate-ping" />
          <circle cx="34" cy="43" r="7" fill={accent} style={{ filter: `drop-shadow(0 0 8px ${accent})` }} />
        </g>
        {[
          [98, 16],
          [98, 70],
          [186, 20],
          [186, 66],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4" fill="rgba(155,214,235,0.5)" />
            <circle cx={cx} cy={cy} r="7" opacity="0.4" fill="none" stroke="rgba(155,214,235,0.35)" className={i % 2 === 0 ? 'animate-ping' : ''} />
          </g>
        ))}
        <circle cx="66" cy="29" r="2" fill="#9bd6eb" className="animate-pulse" />
        <circle cx="66" cy="57" r="2" fill="#618eaf" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
      </svg>
    </div>
  )
}

const FLOW_STEPS = [
  { label: 'Trigger', icon: Bolt },
  { label: 'Agents', icon: Workflow },
  { label: 'Decide', icon: Scale },
  { label: 'Act', icon: Rocket },
]

function FlowVisual({ accent }: { accent: string }) {
  return (
    <div className="relative mt-5 h-[86px] rounded-xl border border-frost/10 bg-base/55 px-3 py-3">
      <div className="absolute left-[8%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-frost/10" />
      <span
        className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full"
        style={{ background: accent, boxShadow: `0 0 10px ${accent}`, animation: 'sweep 2.6s ease-in-out infinite' }}
      />
      <div className="flex h-full items-center justify-between">
        {FLOW_STEPS.map((step, i) => (
          <div
            key={step.label}
            className="flex flex-col items-center gap-1.5 rounded-lg border border-frost/10 bg-base/70 px-2.5 py-1.5"
          >
            <step.icon size={13} style={{ color: i === FLOW_STEPS.length - 1 ? accent : '#9bd6eb' }} />
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProofVisual({ accent }: { accent: string }) {
  const rows = [
    ['680+', 'projects', 1],
    ['92%', 'automation', 0.7],
    ['2400h', 'returned', 0.88],
  ] as const
  return (
    <div className="mt-5 grid grid-cols-3 gap-3">
      {rows.map(([label, note, w], i) => (
        <div key={label} className="rounded-lg border border-frost/10 bg-base/60 p-3">
          <p className="font-mono text-lg font-bold" style={{ color: i === 0 ? accent : '#9bd6eb' }}>
            {label}
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">{note}</p>
          <div className="mt-2 h-1 origin-left overflow-hidden rounded-full bg-primary/20">
            <motion.div
              className="h-full rounded-full"
              style={{ background: accent }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: w }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.15, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ChapterVisual({ visual, accent }: Props) {
  switch (visual) {
    case 'ticker':
      return <TickerVisual accent={accent} />
    case 'pipeline':
      return <PipelineVisual accent={accent} />
    case 'agents':
      return <AgentsVisual accent={accent} />
    case 'flow':
      return <FlowVisual accent={accent} />
    case 'proof':
      return <ProofVisual accent={accent} />
    default:
      return null
  }
}