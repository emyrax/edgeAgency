import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Facebook,
  MessageCircle,
  Music2,
  Phone,
  Users,
  type LucideIcon,
} from 'lucide-react'
import {
  COURSE,
  type AudienceChannel,
  type SocialPlatform,
  type TierId,
} from '../data/courseData'

const PLATFORM_LABEL: Record<SocialPlatform, string> = {
  facebook: 'Facebook',
  tiktok: 'TikTok',
}

const PLATFORM_ICON: Record<SocialPlatform, LucideIcon> = {
  facebook: Facebook,
  tiktok: Music2,
}

const followerFormat = new Intl.NumberFormat('en-NG')

function AudienceCard({ channel }: { channel: AudienceChannel }) {
  const Icon = PLATFORM_ICON[channel.platform]
  const label = `${channel.name} on ${PLATFORM_LABEL[channel.platform]}: ${followerFormat.format(channel.followers)} followers`

  const content = (
    <>
      <span className="v-audience-platform">
        <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
        {PLATFORM_LABEL[channel.platform]}
      </span>
      <span className="v-audience-count">{channel.display}</span>
      <span className="v-audience-name">{channel.name}</span>
      <span className="v-audience-meta">
        {channel.handle ? `${channel.handle} · ` : ''}
        followers
      </span>
      {channel.href ? (
        <span className="v-audience-arrow" aria-hidden="true">
          <ArrowUpRight size={14} />
        </span>
      ) : null}
    </>
  )

  if (channel.href) {
    return (
      <a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        className="v-audience-card is-link"
        aria-label={label}
      >
        {content}
      </a>
    )
  }

  return (
    <div className="v-audience-card" role="group" aria-label={label}>
      {content}
    </div>
  )
}

export function InstructorSection({ onEnroll }: { onEnroll: (tier?: TierId) => void }) {
  const { instructor } = COURSE

  return (
    <section id="about" className="v-section v-instructor-section" aria-labelledby="valino-instructor-heading">
      <div className="v-container">
        <div className="v-instructor">
          <div className="v-instructor-media" data-v-reveal>
            <img
              src="/valino/instructor.jpg"
              alt="Valino smiling in a portrait used for the Valino Comedies class"
              loading="lazy"
              decoding="async"
            />
            <span className="v-instructor-badge">{instructor.role}</span>
          </div>

          <div className="v-instructor-copy" data-v-reveal>
            <span className="v-eyebrow">Meet your instructor</span>
            <h2 id="valino-instructor-heading" className="v-h2">
              {instructor.name}
            </h2>
            <p className="v-instructor-title">{instructor.titleLine}</p>

            <div className="v-instructor-about">
              {instructor.about.map((paragraph) => (
                <p key={paragraph} className="v-body">
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="v-quote">&ldquo;{instructor.quote}&rdquo;</p>

            <button type="button" className="v-button v-button-primary" onClick={() => onEnroll('early-bird')}>
              Reserve your seat
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="v-reach" data-v-reveal>
          <div className="v-reach-head">
            <div>
              <span className="v-eyebrow">Social media presence &amp; audience reach</span>
              <h3 className="v-reach-title">
                A combined audience of <span>{instructor.audience.totalLabel}</span>.
              </h3>
            </div>
            <p className="v-reach-note">{instructor.collaborationNote}</p>
          </div>

          <div className="v-audience-grid" role="group" aria-label="Audience reach by platform">
            {instructor.audience.channels.map((channel) => (
              <AudienceCard key={`${channel.platform}-${channel.name}`} channel={channel} />
            ))}
          </div>

          <div className="v-audience-total">
            <span className="v-audience-total-icon" aria-hidden="true">
              <Users size={17} />
            </span>
            <div>
              <span className="v-audience-total-label">Total following</span>
              <strong className="v-audience-total-value">{instructor.audience.totalLabel}</strong>
            </div>
            <span className="v-audience-total-note">across Facebook and TikTok</span>
          </div>
        </div>

        <div className="v-instructor-details">
          <div className="v-skills-panel" data-v-reveal>
            <span className="v-eyebrow">My core skills</span>
            <h3 className="v-detail-title">What I bring to every frame.</h3>

            <div className="v-skills-list">
              {instructor.skills.map((skill, index) => (
                <div key={skill.title} className="v-skill">
                  <span className="v-skill-check" aria-hidden="true">
                    <Check size={12} strokeWidth={2.4} />
                  </span>
                  <div>
                    <span className="v-skill-title">
                      <span className="v-skill-num">{String(index + 1).padStart(2, '0')}</span>
                      {skill.title}
                    </span>
                    <p className="v-skill-copy">{skill.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="v-contact-panel" data-v-reveal aria-label="Contact and social links">
            <span className="v-eyebrow">Work with Valino</span>
            <h3 className="v-detail-title">Brands, collaborations &amp; training.</h3>
            <p className="v-contact-copy">
              For brand promotions, sponsored content, advertising, creative collaborations, or class enquiries, reach
              out directly.
            </p>

            <div className="v-contact-list">
              <span className="v-contact-row">
                <span className="v-contact-icon" aria-hidden="true">
                  <BadgeCheck size={14} />
                </span>
                <span>
                  <span className="v-contact-label">Brand</span>
                  <span className="v-contact-value">Valino Comedies</span>
                </span>
              </span>

              <a href={COURSE.phones.callHref} className="v-contact-row">
                <span className="v-contact-icon" aria-hidden="true">
                  <Phone size={14} />
                </span>
                <span>
                  <span className="v-contact-label">Phone</span>
                  <span className="v-contact-value">{COURSE.phones.callLabel}</span>
                </span>
              </a>

              <a
                href={COURSE.phones.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="v-contact-row"
              >
                <span className="v-contact-icon" aria-hidden="true">
                  <MessageCircle size={14} />
                </span>
                <span>
                  <span className="v-contact-label">WhatsApp</span>
                  <span className="v-contact-value">{COURSE.phones.whatsappLabel}</span>
                </span>
              </a>
            </div>

            <div className="v-social-links">
              {instructor.audience.channels
                .filter((channel) => channel.href)
                .map((channel) => {
                  const Icon = PLATFORM_ICON[channel.platform]
                  return (
                    <a
                      key={`social-${channel.platform}-${channel.name}`}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v-social-link"
                    >
                      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                      {PLATFORM_LABEL[channel.platform]}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )
                })}
            </div>

            <p className="v-contact-signoff">Valino Comedies — Your Content Can Change Your Life!</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
