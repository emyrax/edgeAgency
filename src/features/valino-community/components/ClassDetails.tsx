import { ArrowUpRight, CalendarDays, MapPin, MessageCircle, Phone } from 'lucide-react'
import { COURSE } from '../data/courseData'

export function ClassDetails() {
  return (
    <section className="v-section">
      <div className="v-container v-details-grid">
        <div className="v-details-copy" data-v-reveal>
          <span className="v-eyebrow">Class details</span>
          <h2 className="v-h2">Registration is open.</h2>
          <p className="v-body">
            The date and venue will be announced. Register now to secure your slot and receive the latest updates
            directly on WhatsApp.
          </p>

          <div className="v-detail-list">
            <div className="v-detail-row">
              <span className="v-detail-icon">
                <CalendarDays size={14} />
              </span>
              <div>
                <span className="v-detail-label">Date</span>
                <p className="v-detail-value">{COURSE.schedule.date}</p>
              </div>
            </div>

            <div className="v-detail-row">
              <span className="v-detail-icon">
                <MapPin size={14} />
              </span>
              <div>
                <span className="v-detail-label">Venue</span>
                <p className="v-detail-value">{COURSE.schedule.venue}</p>
              </div>
            </div>

            <div className="v-detail-row">
              <span className="v-detail-icon">
                <Phone size={14} />
              </span>
              <div>
                <span className="v-detail-label">Call for registration</span>
                <p className="v-detail-value">
                  <a href={COURSE.phones.callHref}>{COURSE.phones.callLabel}</a>
                </p>
              </div>
            </div>

            <div className="v-detail-row">
              <span className="v-detail-icon">
                <MessageCircle size={14} />
              </span>
              <div>
                <span className="v-detail-label">WhatsApp</span>
                <p className="v-detail-value">
                  <a href={COURSE.phones.whatsappHref} target="_blank" rel="noreferrer">
                    {COURSE.phones.whatsappLabel}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="v-cta-row">
            <a
              href={COURSE.phones.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="v-button v-button-primary"
            >
              Get updates on WhatsApp
              <ArrowUpRight size={15} />
            </a>
            <a href={COURSE.phones.callHref} className="v-button v-button-ghost">
              Call {COURSE.phones.callLabel}
            </a>
          </div>
        </div>

        <a
          href="/valino/flyer.jpg"
          target="_blank"
          rel="noreferrer"
          className="v-flyer-card"
          aria-label="Open the Valino Comedies content creation and video editing class flyer"
          data-v-reveal
        >
          <img
            src="/valino/flyer.jpg"
            alt="Valino Comedies content creation and video editing class flyer with class fee and modules"
            loading="lazy"
            decoding="async"
          />
          <span className="v-flyer-label">
            View the flyer
            <ArrowUpRight size={13} />
          </span>
        </a>
      </div>
    </section>
  )
}
