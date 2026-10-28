import {
  Camera,
  Clapperboard,
  Smartphone,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import type { Module, ModuleIcon, TierId } from '../data/courseData'

const MODULE_ICONS: Record<ModuleIcon, LucideIcon> = {
  smartphone: Smartphone,
  camera: Camera,
  clapperboard: Clapperboard,
  trending: TrendingUp,
  wallet: Wallet,
}

type Props = {
  modules: Module[]
  onEnroll: (tier?: TierId) => void
}

export function CurriculumModules({ modules, onEnroll }: Props) {
  return (
    <section id="curriculum" className="v-section">
      <div className="v-container v-curriculum-grid">
        <div className="v-curriculum-sticky">
          <span className="v-eyebrow">What you&apos;ll learn</span>
          <h2 className="v-h2" data-v-split>
            Five modules. One practical workflow.
          </h2>
          <p className="v-body">
            From finding your niche to turning content into income, every module is built to move you forward step by
            step.
          </p>
          <div className="v-inline-pills">
            <span className="v-inline-pill">5 modules</span>
            <span className="v-inline-pill">Phone-first</span>
            <span className="v-inline-pill">Step by step</span>
          </div>
          <button type="button" className="v-button v-button-ghost" onClick={() => onEnroll('early-bird')}>
            Reserve a seat
          </button>
        </div>

        <div className="v-module-list" data-v-module-list>
          <span className="v-module-rail" aria-hidden="true">
            <span className="v-module-progress" data-v-progress />
          </span>

          {modules.map((module) => {
            const Icon = MODULE_ICONS[module.icon]

            return (
              <article key={module.id} className="v-card v-module" data-v-reveal>
                <div className="v-module-side">
                  <span className="v-module-num">{module.id}</span>
                  <span className="v-module-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>
                </div>
                <div>
                  <h3 className="v-module-title">{module.title}</h3>
                  <p className="v-module-desc">{module.desc}</p>
                  <div className="v-module-tags">
                    {module.points.map((point) => (
                      <span key={point} className="v-tag">
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
