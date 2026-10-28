import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clapperboard,
  Instagram,
  MapPin,
  Music2,
  Users,
  Youtube,
} from 'lucide-react'
import { COURSE, type TierId } from '../data/courseData'

const TOOL_CHIPS = [
  { label: 'CapCut', icon: Clapperboard, className: 'v-float-chip--capcut' },
  { label: 'TikTok', icon: Music2, className: 'v-float-chip--tiktok' },
  { label: 'Instagram', icon: Instagram, className: 'v-float-chip--instagram' },
  { label: 'YouTube', icon: Youtube, className: 'v-float-chip--youtube' },
]

export function ValinoHero({ onEnroll }: { onEnroll: (tier?: TierId) => void }) {
  return (
    <section id="top" className="v-hero" data-v-hero>
      <div className="v-grid-lines" aria-hidden="true" />
      <div className="v-grain" aria-hidden="true" />

      <div className="v-container v-hero-inner">
        <div className="v-hero-copy">
          <span className="v-badge" data-v-hero-fade>
            <span className="v-badge-dot" />
            Valino Comedies presents
          </span>

          <h1 className="v-h1 v-hero-title">
            <span className="v-hero-line">
              <span data-v-hero-line>Content Creation &</span>
            </span>
            <span className="v-hero-line">
              <span data-v-hero-line>
                <span className="v-highlight">Video Editing</span>
              </span>
            </span>
            <span className="v-hero-line">
              <span data-v-hero-line>
                <span className="v-script v-hero-class">Class</span>
              </span>
            </span>
          </h1>

          <p className="v-hero-sub" data-v-hero-fade>
            {COURSE.subtitle}
          </p>

          <div className="v-tagline" data-v-hero-fade>
            {COURSE.tagline.map((item) => (
              <span key={item} className="v-tagline-item">
                {item}
              </span>
            ))}
          </div>

          <div className="v-hero-actions" data-v-hero-fade>
            <button type="button" className="v-button v-button-primary" onClick={() => onEnroll('early-bird')}>
              Enroll now
              <ArrowUpRight size={16} />
            </button>
            <a href="#curriculum" className="v-button v-button-ghost">
              View curriculum
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="v-hero-meta" data-v-hero-fade>
            <span className="v-meta-item">
              <CalendarDays size={13} />
              Date: {COURSE.schedule.date}
            </span>
            <span className="v-meta-item">
              <MapPin size={13} />
              Venue: {COURSE.schedule.venue}
            </span>
            <span className="v-meta-item">
              <Users size={13} />
              Limited slots available
            </span>
          </div>
        </div>

        <div className="v-hero-visual" data-v-hero-fade>
          <div className="v-portrait-wrap">
            <div className="v-portrait-glow" aria-hidden="true" />

            <div className="v-portrait-frame" data-v-portrait>
              <img
                src="/valino/instructor.jpg"
                alt="Valino, the creator behind Valino Comedies"
                className="v-portrait-img"
                loading="eager"
                decoding="async"
              />
            </div>

            {TOOL_CHIPS.map(({ label, icon: Icon, className }) => (
              <span key={label} className={`v-float-chip ${className}`}>
                <Icon size={13} />
                {label}
              </span>
            ))}

            <span className="v-hero-script" aria-hidden="true">
              Create • Edit • Post • Grow
            </span>
          </div>

          <div className="v-tool-row" aria-hidden="true">
            {TOOL_CHIPS.map(({ label, icon: Icon }) => (
              <span key={label} className="v-float-chip">
                <Icon size={12} />
                {label}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
