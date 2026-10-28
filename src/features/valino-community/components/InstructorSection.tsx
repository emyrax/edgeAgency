import { ArrowUpRight } from 'lucide-react'
import { COURSE, type TierId } from '../data/courseData'

export function InstructorSection({ onEnroll }: { onEnroll: (tier?: TierId) => void }) {
  return (
    <section className="v-section">
      <div className="v-container v-instructor">
        <div className="v-instructor-media" data-v-reveal>
          <img
            src="/valino/instructor.jpg"
            alt="Valino smiling in a portrait used for the Valino Comedies class"
            loading="lazy"
            decoding="async"
          />
          <span className="v-instructor-badge">{COURSE.instructor.role}</span>
        </div>

        <div className="v-instructor-copy" data-v-reveal>
          <span className="v-eyebrow">Meet your instructor</span>
          <h2 className="v-h2">{COURSE.instructor.name}</h2>
          <p className="v-body">{COURSE.instructor.bio}</p>
          <p className="v-quote">&ldquo;{COURSE.instructor.quote}&rdquo;</p>
          <button type="button" className="v-button v-button-primary" onClick={() => onEnroll('early-bird')}>
            Reserve your seat
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}
