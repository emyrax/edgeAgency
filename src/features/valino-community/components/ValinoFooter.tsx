import { ArrowUpRight } from 'lucide-react'
import { COURSE } from '../data/courseData'
import { ValinoWordmark } from './ValinoWordmark'

export function ValinoFooter() {
  return (
    <footer className="v-footer">
      <div className="v-container">
        <div className="v-footer-grid">
          <div>
            <ValinoWordmark />
            <p className="v-footer-copy">
              {COURSE.title}. Create, edit, post and grow with a practical workflow you can use immediately.
            </p>
          </div>

          <div>
            <p className="v-footer-title">Explore</p>
            <nav className="v-footer-links" aria-label="Footer">
              <a href="#curriculum" className="v-footer-link">
                Curriculum
              </a>
              <a href="#pricing" className="v-footer-link">
                Pricing
              </a>
              <a href="#faq" className="v-footer-link">
                FAQ
              </a>
            </nav>
          </div>

          <div>
            <p className="v-footer-title">Contact</p>
            <div className="v-footer-links">
              <a href={COURSE.phones.callHref} className="v-footer-link">
                {COURSE.phones.callLabel}
              </a>
              <a
                href={COURSE.phones.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="v-footer-link inline-flex items-center gap-1"
              >
                WhatsApp {COURSE.phones.whatsappLabel}
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="v-footer-bottom">
          <p>&copy; {new Date().getFullYear()} Valino Comedies. All rights reserved.</p>
          <p>Content Creation &amp; Video Editing Class</p>
        </div>
      </div>
    </footer>
  )
}
