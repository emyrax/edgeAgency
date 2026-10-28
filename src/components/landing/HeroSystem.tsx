import {
  Bot,
  Code2,
  Compass,
  Megaphone,
  Package,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { HERO_NODES, type SystemNode } from '../../data/landing'

const ICONS: Record<SystemNode['icon'], LucideIcon> = {
  compass: Compass,
  bot: Bot,
  workflow: Workflow,
  megaphone: Megaphone,
  code: Code2,
  package: Package,
}

function NodeCard({ node }: { node: SystemNode }) {
  const Icon = ICONS[node.icon]
  return (
    <div
      data-hero-node
      data-sx={node.sx}
      data-sy={node.sy}
      className="group relative flex items-center gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.045] p-3.5 backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.075]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#9bd6eb]">
        <Icon size={16} strokeWidth={1.8} />
      </span>
      <span className="min-w-0">
        <span className="block text-[12.5px] font-semibold tracking-[-0.01em] text-white">{node.label}</span>
        <span className="mt-0.5 block text-[10.5px] text-white/45">{node.detail}</span>
      </span>
      <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#9bd6eb]/50 transition-colors group-hover:bg-[#9bd6eb]" />
    </div>
  )
}

export default function HeroSystem() {
  const left = HERO_NODES.filter((node) => node.side === 'left')
  const right = HERO_NODES.filter((node) => node.side === 'right')

  return (
    <div className="relative mx-auto w-full max-w-[1160px]">
      <div className="pointer-events-none absolute -inset-x-16 -top-16 h-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,214,235,0.2),transparent_70%)] blur-3xl" />
      <div className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#151c28]/80 p-3 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-4">
        <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-60" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />

        <div className="relative flex items-center justify-between gap-3 px-1.5 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-[#9bd6eb]/80" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">Edge system / live map</span>
          </div>
          <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            One operating layer
          </span>
        </div>

        <div className="relative grid gap-3 lg:grid-cols-[1fr_0.92fr_1fr] lg:items-center lg:gap-5">
          <div className="order-2 grid gap-2.5 sm:grid-cols-2 lg:order-none lg:grid-cols-1">
            {left.map((node) => (
              <NodeCard key={node.label} node={node} />
            ))}
          </div>

          <div className="relative order-1 flex min-h-[210px] items-center justify-center py-3 lg:order-none lg:min-h-[250px]">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
              <div className="h-[190px] w-[190px] rounded-full border border-white/[0.07] lg:h-[230px] lg:w-[230px]" />
              <div
                data-hero-ring
                className="absolute h-[150px] w-[150px] rounded-full border border-dashed border-[#9bd6eb]/25 lg:h-[182px] lg:w-[182px]"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#9bd6eb] shadow-[0_0_18px_rgba(155,214,235,0.8)]" />
              </div>
              <div className="absolute h-[110px] w-[110px] rounded-full border border-white/[0.09] lg:h-[132px] lg:w-[132px]" />
            </div>

            <div
              data-hero-core
              className="relative z-10 flex h-[112px] w-[112px] flex-col items-center justify-center rounded-full border border-[#9bd6eb]/30 bg-[radial-gradient(circle_at_35%_25%,rgba(155,214,235,0.28),rgba(21,28,40,0.95)_65%)] text-center shadow-[0_0_60px_rgba(47,98,161,0.35)] lg:h-[132px] lg:w-[132px]"
            >
              <Sparkles size={18} className="text-[#9bd6eb]" />
              <span className="mt-1.5 font-display text-[19px] font-semibold tracking-[-0.06em] text-white lg:text-[22px]">
                EDGE
              </span>
              <span className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.18em] text-white/40">Operating layer</span>
            </div>
          </div>

          <div className="order-3 grid gap-2.5 sm:grid-cols-2 lg:order-none lg:grid-cols-1">
            {right.map((node) => (
              <NodeCard key={node.label} node={node} />
            ))}
          </div>
        </div>

        <div
          data-hero-status
          className="relative mt-3 flex flex-col gap-2 border-t border-white/[0.07] px-1.5 pt-3 text-[9px] font-medium uppercase tracking-[0.14em] text-white/35 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck size={11} className="text-[#9bd6eb]/70" />
            Governed by design · human approval gates
          </span>
          <span className="flex items-center gap-3">
            <span>Discover</span>
            <span className="text-white/15">/</span>
            <span>Build</span>
            <span className="text-white/15">/</span>
            <span className="text-[#9bd6eb]/80">Operate</span>
          </span>
        </div>
      </div>
    </div>
  )
}
