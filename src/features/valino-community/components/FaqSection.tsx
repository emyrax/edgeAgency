import { useState } from 'react'
import { Plus } from 'lucide-react'
import { COURSE } from '../data/courseData'

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="v-section">
      <div className="v-container">
        <div className="v-section-head">
          <span className="v-eyebrow">FAQ</span>
          <h2 className="v-h2" data-v-split>
            Questions, answered.
          </h2>
          <p className="v-body">
            Everything you need to know before you reserve your seat. If you still have a question, send us a message
            on WhatsApp.
          </p>
        </div>

        <div className="v-faq">
          {COURSE.faqs.map((faq, index) => {
            const isOpen = open === index
            const panelId = `valino-faq-panel-${index}`
            const triggerId = `valino-faq-trigger-${index}`

            return (
              <div key={faq.question} className="v-faq-item">
                <button
                  type="button"
                  id={triggerId}
                  className="v-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className={`v-faq-icon ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                    <Plus size={15} />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`v-faq-panel ${isOpen ? 'is-open' : ''}`}
                >
                  <div>
                    <p className="v-faq-answer">{faq.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="v-faq-foot">
          Still have a question?
          <a href={COURSE.phones.whatsappHref} target="_blank" rel="noreferrer">
            Chat with us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  )
}
