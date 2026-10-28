import { ArrowUpRight, Check } from 'lucide-react'
import type { Tier, TierId } from '../data/courseData'

type Props = {
  tiers: Tier[]
  onEnroll: (tier: TierId) => void
}

export function PricingTiers({ tiers, onEnroll }: Props) {
  return (
    <section id="pricing" className="v-section">
      <div className="v-container">
        <div className="v-section-head">
          <span className="v-eyebrow">Class fee</span>
          <h2 className="v-h2" data-v-split>
            Pick the tier that fits how you learn.
          </h2>
          <p className="v-body">
            Every tier includes the full five-module class. Choose Early Bird while slots last, or step up to VIP for
            personal guidance.
          </p>
        </div>

        <div className="v-pricing-grid">
          {tiers.map((tier) => (
            <article
              key={tier.id}
              className={`v-card v-price-card ${tier.featured ? 'is-featured' : ''}`}
              data-v-reveal
            >
              {tier.badge ? <span className="v-price-badge">{tier.badge}</span> : null}
              <span className="v-price-name">{tier.name}</span>
              <span className="v-price-value">{tier.priceLabel}</span>
              <span className="v-price-note">{tier.note}</span>

              <div className="v-price-features">
                {tier.features.map((feature) => (
                  <span key={feature} className="v-price-feature">
                    <Check size={13} strokeWidth={2.2} />
                    {feature}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className={`v-button ${tier.featured ? 'v-button-primary' : 'v-button-ghost'}`}
                onClick={() => onEnroll(tier.id)}
              >
                Reserve {tier.name}
                <ArrowUpRight size={15} />
              </button>
            </article>
          ))}
        </div>

        <p className="v-pricing-note">
          Registration takes less than a minute. Payment details are shared on WhatsApp after you register.
        </p>
      </div>
    </section>
  )
}
