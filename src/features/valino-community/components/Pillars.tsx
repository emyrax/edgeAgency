import { Lightbulb, Scissors, Send, TrendingUp, type LucideIcon } from 'lucide-react'

const PILLARS: Array<{ number: string; title: string; copy: string; icon: LucideIcon }> = [
  {
    number: '01',
    title: 'Create',
    copy: 'Find your niche, shape ideas and build a story worth watching.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Edit',
    copy: 'Cut, caption and polish with a repeatable CapCut workflow.',
    icon: Scissors,
  },
  {
    number: '03',
    title: 'Post',
    copy: 'Publish with intent and learn how to get real engagement.',
    icon: Send,
  },
  {
    number: '04',
    title: 'Grow',
    copy: 'Turn attention into an audience and your content into income.',
    icon: TrendingUp,
  },
]

export function Pillars() {
  return (
    <section className="v-section">
      <div className="v-container">
        <div className="v-section-head">
          <span className="v-eyebrow">The workflow</span>
          <h2 className="v-h2" data-v-split>
            Create. Edit. Post. Grow.
          </h2>
          <p className="v-body">
            One practical path from the first idea to content that can earn. Every part of the class builds on the
            next.
          </p>
        </div>

        <div className="v-pillars">
          {PILLARS.map(({ number, title, copy, icon: Icon }) => (
            <article key={number} className="v-card v-pillar" data-v-reveal>
              <div className="v-pillar-top">
                <span className="v-pillar-num">{number}</span>
                <span className="v-pillar-icon">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
              </div>
              <h3 className="v-pillar-title">{title}</h3>
              <p className="v-pillar-copy">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
