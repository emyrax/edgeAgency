import {
  Clapperboard,
  Instagram,
  Music2,
  Smartphone,
  TrendingUp,
  Youtube,
  type LucideIcon,
} from 'lucide-react'

const ITEMS: Array<{ label: string; icon: LucideIcon }> = [
  { label: 'CapCut', icon: Clapperboard },
  { label: 'TikTok', icon: Music2 },
  { label: 'Instagram', icon: Instagram },
  { label: 'YouTube', icon: Youtube },
  { label: 'Content', icon: Smartphone },
  { label: 'Edit', icon: Clapperboard },
  { label: 'Post', icon: Instagram },
  { label: 'Grow', icon: TrendingUp },
]

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="v-marquee-group" aria-hidden={hidden || undefined}>
      {ITEMS.map(({ label, icon: Icon }, index) => (
        <span key={`${label}-${index}`} className="v-ticker-item">
          <Icon size={14} strokeWidth={1.7} />
          {label}
          <span className="v-ticker-dot" />
        </span>
      ))}
    </div>
  )
}

export function ToolsTicker() {
  return (
    <div
      className="v-ticker"
      aria-label="Tools and skills covered: CapCut, TikTok, Instagram, YouTube, content, editing, posting and growth"
    >
      <div className="v-marquee">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  )
}
