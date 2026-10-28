import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { COURSE, type TierId } from '../data/courseData'

export function FinalCta({ onEnroll }: { onEnroll: (tier?: TierId) => void }) {
  return (
    <section className="v-final">
      <span className="v-final-bg" aria-hidden="true">
        CREATE · EDIT · POST · GROW
      </span>
      <span className="v-final-glow" aria-hidden="true" />
      <div className="v-grain" aria-hidden="true" />

      <div className="v-container v-final-inner">
        <span className="v-eyebrow">Your next chapter</span>
        <h2 className="v-h2">{COURSE.instructor.quote}</h2>
        <p className="v-body">
          Reserve your seat and get the practical workflow to create, edit, post and grow your content with confidence.
        </p>
        <div className="v-cta-row">
          <button type="button" className="v-button v-button-primary" onClick={() => onEnroll('early-bird')}>
            Enroll now
            <ArrowUpRight size={16} />
          </button>
          <a
            href={COURSE.phones.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="v-button v-button-ghost"
          >
            <MessageCircle size={15} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
