import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  BarChart3,
  Bot,
  Boxes,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Gauge,
  Globe2,
  Headphones,
  Layers,
  LayoutDashboard,
  ListChecks,
  Lock,
  MessageSquare,
  Minus,
  PlugZap,
  Plus,
  Quote,
  RefreshCw,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react'
import {
  ASSISTANTS,
  BENEFITS,
  COMPANY_LOGOS,
  FAQ_CATEGORIES,
  FAQS,
  IMPACT,
  INTEGRATIONS,
  LEGACY_PROBLEMS,
  METRICS,
  MODULES,
  PRICING_FEATURES,
  PRICING_PLANS,
  TESTIMONIALS,
  UPDATES,
  type PricingPlan,
} from '../../data/edgeagen'
import { CTAButton, CheckMark, Counter, Eyebrow, Reveal, SectionHeading, TextLink } from './Brand'

const ICONS = {
  trending: TrendingUp,
  shield: ShieldCheck,
  sparkles: Sparkles,
  shopping: ShoppingBag,
  message: MessageSquare,
  chart: BarChart3,
  refresh: RefreshCw,
  database: Database,
  send: Send,
  headphones: Headphones,
  layout: LayoutDashboard,
  activity: Activity,
  workflow: Workflow,
  list: ListChecks,
  zap: Zap,
  bot: Bot,
  layers: Layers,
  globe: Globe2,
  lock: Lock,
  gauge: Gauge,
  boxes: Boxes,
  plug: PlugZap,
  users: Users,
  rocket: Rocket,
} as const

type IconName = keyof typeof ICONS

function Icon({ name, size = 18, className = '' }: { name: string; size?: number; className?: string }) {
  const Component = ICONS[name as IconName] ?? Sparkles
  return <Component size={size} strokeWidth={1.6} className={className} />
}

export function PageHero({
  eyebrow,
  title,
  body,
  primary = 'Start for free',
  primaryHref = '/book-a-demo',
  secondary = 'Book a demo',
  secondaryHref = '/book-a-demo',
  visual,
  compact = false,
}: {
  eyebrow: string
  title: ReactNode
  body: string
  primary?: string
  primaryHref?: string
  secondary?: string
  secondaryHref?: string
  visual?: ReactNode
  compact?: boolean
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.07]">
      <div className="pointer-events-none absolute inset-0 ea-grid opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[900px] -translate-x-1/2 ea-orange-glow opacity-60" />
      <div className={`ea-container relative ${compact ? 'pb-16 pt-16 sm:pt-20' : 'pb-20 pt-20 sm:pb-28 sm:pt-28'}`}>
        <div className={`${visual ? 'grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]' : 'mx-auto max-w-4xl text-center'}`}>
          <div>
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="ea-h1 mt-6 text-white">{title}</h1>
            </Reveal>
            <Reveal delay={150}>
              <p className={`mt-6 text-[15px] leading-7 text-white/58 sm:text-[17px] ${visual ? 'max-w-xl' : 'mx-auto max-w-2xl'}`}>
                {body}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className={`mt-8 flex flex-col gap-3 sm:flex-row ${visual ? '' : 'justify-center'}`}>
                <CTAButton href={primaryHref}>{primary}</CTAButton>
                {secondary ? (
                  <CTAButton href={secondaryHref} variant="ghost">
                    {secondary}
                  </CTAButton>
                ) : null}
              </div>
            </Reveal>
          </div>
          {visual ? <Reveal delay={180}>{visual}</Reveal> : null}
        </div>
      </div>
    </section>
  )
}

export function LogoMarquee({ label = 'Trusted by modern commerce teams' }: { label?: string }) {
  const logos = [...COMPANY_LOGOS, ...COMPANY_LOGOS]
  return (
    <div className="border-b border-white/[0.07] py-9">
      <p className="text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">{label}</p>
      <div className="mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="ea-marquee items-center gap-12 px-6 sm:gap-18">
          {logos.map((logo, index) => (
            <img
              key={`${logo.src}-${index}`}
              src={logo.src}
              alt=""
              aria-hidden="true"
              className="h-6 w-auto max-w-[118px] shrink-0 opacity-45 transition-opacity hover:opacity-85 sm:h-7"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function MetricsBand() {
  return (
    <section className="border-b border-white/[0.07] bg-[#080808]">
      <div className="ea-container grid grid-cols-2 gap-px py-2 md:grid-cols-4">
        {METRICS.map((metric, index) => (
          <Reveal key={metric.label} delay={index * 60} className="border-white/[0.07] px-2 py-8 md:border-l md:px-6 md:first:border-l-0 lg:px-8">
            <div className="font-ea-display text-[42px] font-semibold leading-none tracking-[-0.05em] text-white sm:text-[52px]">
              <Counter value={metric.value} suffix={metric.suffix} decimals={metric.decimals} />
            </div>
            <p className="mt-3 text-[13px] font-medium text-white/66">{metric.label}</p>
            <p className="mt-1 text-[11px] text-white/32">{metric.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function BenefitsGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section className="ea-section">
      <div className="ea-container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Why edgeagen"
              title={
                <>
                  Built for the way
                  <br />
                  shoppers decide.
                </>
              }
              body="Commerce has moved from browsing to asking. edgeagen gives every customer a knowledgeable guide, without adding headcount or risking your brand."
            />
          </Reveal>
          <Reveal delay={100} className="lg:pb-2">
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {['Intent-aware', 'Catalog-grounded', 'Brand-safe', 'Always on'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-white/48">
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className={`mt-12 grid gap-4 ${compact ? 'md:grid-cols-3' : 'md:grid-cols-3'}`}>
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 70}>
              <article className="ea-panel ea-panel-hover flex h-full flex-col p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ea-orange">
                    <Icon name={benefit.icon} size={19} />
                  </div>
                  <span className="font-ea-display text-xs text-white/20">0{index + 1}</span>
                </div>
                <h3 className="mt-8 font-ea-display text-2xl font-medium tracking-[-0.03em] text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/48">{benefit.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ModulesSection() {
  return (
    <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
      <div className="ea-container">
        <Reveal>
          <SectionHeading
            eyebrow="Product modules"
            title={
              <>
                Three layers of
                <br />
                intelligent commerce.
              </>
            }
            body="Discovery, conversation, and re-engagement work as one system. Start with the module that moves your metric, then expand."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {MODULES.map((module, index) => (
            <Reveal key={module.title} delay={index * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#0d0d0d]">
                <div className="relative aspect-[1.27] overflow-hidden border-b border-white/[0.07] bg-[#111]">
                  <img
                    src={module.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/60 backdrop-blur">
                    {module.number}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-ea-display text-[26px] leading-tight tracking-[-0.035em] text-white">{module.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/48">{module.body}</p>
                  <Link to="/platform" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-white/70 transition-colors hover:text-ea-orange">
                    Explore module
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LegacySection() {
  return (
    <section className="ea-section">
      <div className="ea-container grid items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
        <Reveal>
          <SectionHeading
            eyebrow="The shift"
            title={
              <>
                Legacy commerce
                <br />
                wasn't built for intent.
              </>
            }
            body="Most storefronts still ask customers to navigate menus, filters, and static pages. AI changes the interface from browsing to asking."
          />
          <div className="mt-9 space-y-3">
            {LEGACY_PROBLEMS.map((problem, index) => (
              <div key={problem.title} className="flex gap-4 rounded-2xl border border-white/[0.08] p-4 transition-colors hover:border-white/[0.16]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[0.05] font-ea-display text-xs text-white/45">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{problem.title}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-white/44">{problem.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-[#0d0d0d] p-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <img src="/edgeagen/img/solution-background-image1.webp" alt="Conversational commerce interface" className="aspect-[0.92] w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 pt-20">
                <div className="rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ea-lime">
                    <span className="h-1.5 w-1.5 rounded-full bg-ea-lime" />
                    Intent captured
                  </div>
                  <p className="mt-3 font-ea-display text-xl leading-tight tracking-[-0.02em] text-white">
                    I need a waterproof jacket for long hikes, under £200.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[12px] text-white/44">
                    <Sparkles size={13} className="text-ea-orange" aria-hidden="true" />
                    3 products matched. Comparison ready.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function TestimonialRail({ heading = true }: { heading?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: number) => {
    const node = document.getElementById('edgeagen-testimonials')
    if (!node) return
    node.scrollBy({ left: direction * Math.min(460, node.clientWidth * 0.86), behavior: 'smooth' })
  }

  return (
    <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
      <div className="ea-container">
        <div className="flex items-end justify-between gap-6">
          {heading ? (
            <Reveal>
              <SectionHeading
                eyebrow="Customer stories"
                title={
                  <>
                    Teams ship faster
                    <br />
                    when the answer is clear.
                  </>
                }
                body="See how commerce teams turn product questions into confident decisions."
              />
            </Reveal>
          ) : (
            <div />
          )}
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scroll(-1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/60 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        <div id="edgeagen-testimonials" ref={trackRef} className="ea-testimonial-track mt-10">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="ea-testimonial-card flex w-[84vw] max-w-[430px] shrink-0 flex-col justify-between rounded-[24px] border border-white/[0.09] bg-[#0e0e0e] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-ea-orange/20 bg-ea-orange/10 text-ea-orange">
                    <Quote size={15} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div className="flex gap-1 text-ea-orange" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-5 font-ea-display text-[20px] leading-[1.42] tracking-[-0.025em] text-white/88 sm:text-[21px]">
                  <p>{item.quote}</p>
                </blockquote>
              </div>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                <img src={item.image} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-white">{item.name}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] leading-4 text-white/42">
                    <span className="inline-flex items-center gap-1.5">
                      <BriefcaseBusiness size={11} aria-hidden="true" />
                      {item.role}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={11} aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>
                </div>
                <img src={item.logo} alt="" className="h-5 max-w-[64px] shrink-0 object-contain opacity-50" loading="lazy" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AssistantBand() {
  return (
    <section className="ea-section overflow-hidden">
      <div className="ea-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#0b0b0b] px-6 py-14 sm:px-10 sm:py-18 lg:px-16 lg:py-24">
            <div className="pointer-events-none absolute right-[-10%] top-[-30%] h-[420px] w-[420px] ea-lime-glow" />
            <div className="pointer-events-none absolute inset-0 ea-grid opacity-40" />
            <div className="relative mx-auto max-w-3xl text-center">
              <Eyebrow>AI discovery</Eyebrow>
              <h2 className="ea-h2 mt-6 text-white">{ASSISTANTS.title}</h2>
              <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-white/55">{ASSISTANTS.body}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-2">
                {ASSISTANTS.platforms.map((platform) => (
                  <span key={platform} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-white/64">
                    {platform}
                  </span>
                ))}
              </div>
              <div className="mt-9">
                <TextLink href="/integration">Explore AI integrations</TextLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const PLAN_ICONS = {
  starter: Rocket,
  growth: Sparkles,
  enterprise: ShieldCheck,
} as const

function PlanCard({ plan, yearly }: { plan: PricingPlan; yearly: boolean }) {
  const Icon = PLAN_ICONS[plan.id]
  const isEnterprise = plan.id === 'enterprise'
  const price = yearly ? plan.yearly : plan.monthly

  return (
    <article
      className={`ea-plan-card group relative flex h-full flex-col overflow-hidden rounded-[28px] border p-6 sm:p-7 ${
        plan.featured
          ? 'ea-plan-card-featured border-ea-orange/45 bg-gradient-to-b from-[#0b2028] via-[#0d1417] to-[#0d0d0d] shadow-[0_24px_80px_rgba(34,211,238,0.12)]'
          : 'border-white/[0.1] bg-[#0d0d0d]'
      }`}
    >
      {plan.featured ? (
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ea-orange/10 blur-3xl" aria-hidden="true" />
      ) : null}

      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border ${
            plan.featured
              ? 'border-ea-orange/25 bg-ea-orange/12 text-ea-orange'
              : 'border-white/10 bg-white/[0.04] text-white/60'
          }`}
        >
          <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
        </span>
        {plan.featured ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ea-orange px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#031318]">
            <Sparkles size={10} aria-hidden="true" />
            Most popular
          </span>
        ) : null}
      </div>

      <p className="relative mt-5 font-ea-display text-xl font-medium tracking-[-0.02em] text-white">{plan.name}</p>

      <div className="relative mt-4 flex flex-wrap items-end gap-x-2 gap-y-1" aria-live="polite">
        <span
          key={`${plan.id}-${yearly}`}
          className="ea-price-value font-ea-display text-[44px] font-semibold leading-none tracking-[-0.05em] text-white"
        >
          {price}
        </span>
        {!isEnterprise ? (
          <span className="inline-flex items-center gap-1.5 pb-1 text-[11px] text-white/40">
            <CalendarDays size={12} aria-hidden="true" />
            per month
          </span>
        ) : null}
      </div>
      <p className="relative mt-1.5 text-[11px] text-white/32">
        {isEnterprise ? 'Tailored to your volume' : yearly ? 'Billed annually' : 'Billed monthly'}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-white/50">
          <Users size={11} aria-hidden="true" />
          {plan.billing.seats}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-white/50">
          <Zap size={11} aria-hidden="true" />
          {plan.billing.credits}
        </span>
      </div>

      <CTAButton href={plan.href} variant={plan.featured ? 'primary' : 'ghost'} className="relative mt-6 w-full">
        {plan.cta}
      </CTAButton>
      <p className="relative mt-3 text-center text-[11px] text-white/30">{plan.summary}</p>

      <ul className="relative mt-7 space-y-3 border-t border-white/[0.08] pt-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-[13px] leading-5 text-white/58">
            <CheckMark />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function PricingSection({ showTable = false, compact = false }: { showTable?: boolean; compact?: boolean }) {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className={`ea-section ${compact ? '' : 'border-y border-white/[0.07] bg-[#080808]'}`}>
      <div className="ea-container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title={
              <>
                Plans that scale
                <br />
                with your ambition.
              </>
            }
            body="Start free. Add capacity as conversations grow. Move to enterprise controls when you need them."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex justify-center">
            <div
              role="group"
              aria-label="Billing period"
              className="inline-flex rounded-full border border-white/10 bg-white/[0.035] p-1"
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                aria-pressed={!yearly}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${!yearly ? 'bg-white text-black' : 'text-white/50 hover:text-white/75'}`}
              >
                <CalendarDays size={13} aria-hidden="true" />
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                aria-pressed={yearly}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${yearly ? 'bg-white text-black' : 'text-white/50 hover:text-white/75'}`}
              >
                <BadgePercent size={13} aria-hidden="true" />
                Yearly
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${yearly ? 'bg-black/10 text-black/70' : 'bg-ea-orange/15 text-ea-orange'}`}>
                  Save up to 30%
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 90} className="h-full">
              <PlanCard plan={plan} yearly={yearly} />
            </Reveal>
          ))}
        </div>

        {showTable ? <PricingTable /> : null}

        <p className="mt-7 text-center text-[11px] text-white/30">
          Prices exclude VAT. AI credits reset monthly. Cancel or change plans at any time.
        </p>
      </div>
    </section>
  )
}

export function PricingTable() {
  return (
    <div className="mt-16 overflow-hidden rounded-[24px] border border-white/[0.1]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.08] bg-white/[0.03]">
              <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/35">Feature</th>
              <th className="p-4 text-[13px] font-semibold text-white">Starter</th>
              <th className="p-4 text-[13px] font-semibold text-ea-orange">Growth</th>
              <th className="p-4 text-[13px] font-semibold text-white">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {PRICING_FEATURES.map((row) => (
              <tr key={row.label} className="border-b border-white/[0.06] last:border-0">
                <td className="p-4 text-[13px] text-white/62">{row.label}</td>
                {row.values.map((value, index) => (
                  <td key={index} className={`p-4 text-[13px] ${index === 1 ? 'text-white/78' : 'text-white/48'}`}>
                    {value === 'Included' ? <Check size={15} className="text-ea-lime" /> : value === '-' ? <Minus size={14} className="text-white/22" /> : value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function FaqSection({
  heading = true,
  limit,
  filterable = false,
}: {
  heading?: boolean
  limit?: number
  filterable?: boolean
}) {
  const [open, setOpen] = useState<string | null>(FAQS[0].question)
  const [category, setCategory] = useState<string>('All')
  const filtered = FAQS.filter((item) => (category === 'All' ? true : item.category === category)).slice(0, limit)

  return (
    <section className="ea-section">
      <div className="ea-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          {heading ? (
            <Reveal>
              <SectionHeading
                eyebrow="FAQs"
                title={
                  <>
                    Questions,
                    <br />
                    answered clearly.
                  </>
                }
                body="Everything teams usually ask before connecting their catalog and launching their first AI shopping agent."
              />
            </Reveal>
          ) : null}
          <Reveal delay={100}>
            <div className="mt-8 hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 lg:block">
              <p className="text-[13px] font-semibold text-white">Still deciding?</p>
              <p className="mt-1 text-[12px] leading-5 text-white/42">Talk to an expert about your catalog, channels, and rollout.</p>
              <TextLink href="/contact-us" className="mt-4">
                Talk to an expert
              </TextLink>
            </div>
          </Reveal>
        </div>

        <div>
          {filterable ? (
            <div className="mb-5 flex flex-wrap gap-2">
              {['All', ...FAQ_CATEGORIES].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    category === item ? 'border-white/30 bg-white text-black' : 'border-white/10 text-white/45 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}
          <div>
            {filtered.map((item) => {
              const isOpen = open === item.question
              return (
                <div key={item.question} className="ea-faq-item">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.question)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[14px] font-medium leading-6 text-white/86 sm:text-[15px]">{item.question}</span>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/12 text-white/50">
                      {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                  </button>
                  <div className="ea-faq-body" data-open={isOpen}>
                    <div>
                      <p className="max-w-2xl pb-5 pr-10 text-[13px] leading-6 text-white/45">{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function UpdatesGrid() {
  return (
    <section className="ea-section border-y border-white/[0.07] bg-[#080808]">
      <div className="ea-container">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <SectionHeading eyebrow="Latest updates" title="Ideas for the next era of commerce." />
          </Reveal>
          <TextLink href="/blog" className="hidden shrink-0 pb-2 sm:inline-flex">
            View all
          </TextLink>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {UPDATES.map((post, index) => (
            <Reveal key={post.slug} delay={index * 70}>
              <Link to={`/blog/${post.slug}`} className="group block h-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0d0d0d]">
                <div className="aspect-[1.5] overflow-hidden">
                  <img src={post.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-white/32">
                    <span>{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={10} aria-hidden="true" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="mt-3 font-ea-display text-[22px] leading-tight tracking-[-0.03em] text-white">{post.title}</h3>
                  <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-white/42">{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 sm:hidden">
          <TextLink href="/blog">View all</TextLink>
        </div>
      </div>
    </section>
  )
}

export function CtaBand({
  title = 'Make every product conversation count.',
  body = 'Connect your catalog, launch your first AI shopping agent, and learn what your customers are really asking for.',
  primary = 'Start for free',
  primaryHref = '/book-a-demo',
  secondary = 'Book a demo',
  secondaryHref = '/book-a-demo',
}: {
  title?: string
  body?: string
  primary?: string
  primaryHref?: string
  secondary?: string
  secondaryHref?: string
}) {
  return (
    <section className="ea-section">
      <div className="ea-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#0c0c0c] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-ea-orange/20 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-ea-lime/8 blur-[90px]" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <Eyebrow>Get started</Eyebrow>
                <h2 className="ea-h2 mt-5 text-white">{title}</h2>
                <p className="mt-4 max-w-xl text-[14px] leading-6 text-white/50 sm:text-[15px]">{body}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <CTAButton href={primaryHref}>{primary}</CTAButton>
                <CTAButton href={secondaryHref} variant="ghost">
                  {secondary}
                </CTAButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function CapabilityGrid({
  items,
  columns = 3,
  eyebrow = 'Capabilities',
  title,
  body,
}: {
  items: readonly { title: string; body: string; icon?: string }[]
  columns?: 2 | 3 | 4
  eyebrow?: string
  title?: ReactNode
  body?: string
}) {
  const grid = columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <section className="ea-section">
      <div className="ea-container">
        {title ? (
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title} body={body} />
          </Reveal>
        ) : null}
        <div className={`grid gap-4 ${title ? 'mt-12' : ''} ${grid}`}>
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 50}>
              <article className="ea-panel ea-panel-hover h-full p-6">
                <div className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ea-orange">
                  <Icon name={item.icon ?? 'sparkles'} size={16} />
                </div>
                <h3 className="mt-6 text-[15px] font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-white/46">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function IntegrationGrid({ filterable = true }: { filterable?: boolean }) {
  const categories = ['All', 'Commerce', 'Communication', 'Analytics', 'Automation']
  const [category, setCategory] = useState('All')
  const filtered = INTEGRATIONS.filter((item) => (category === 'All' ? true : item.category === category))

  return (
    <section className="ea-section">
      <div className="ea-container">
        {filterable ? (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                  category === item ? 'border-white/30 bg-white text-black' : 'border-white/10 text-white/45 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <Reveal key={item.name} delay={index * 40}>
              <article className="ea-panel ea-panel-hover flex h-full gap-4 p-5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ea-orange">
                  <Icon name={item.icon} size={17} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-semibold text-white">{item.name}</h3>
                    <span className="rounded-full border border-white/8 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.1em] text-white/28">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2 text-[12px] leading-5 text-white/44">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ImpactBand() {
  return (
    <section className="border-y border-white/[0.07] bg-[#080808]">
      <div className="ea-container grid grid-cols-2 gap-px py-2 md:grid-cols-4">
        {IMPACT.map((item, index) => (
          <Reveal key={item.label} delay={index * 50} className="px-2 py-8 text-center md:px-5">
            <p className="font-ea-display text-[38px] font-semibold tracking-[-0.05em] text-white">{item.value}</p>
            <p className="mt-2 text-[12px] text-white/40">{item.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function FeatureSplit({
  eyebrow,
  title,
  body,
  image,
  reverse = false,
  bullets = [],
  children,
}: {
  eyebrow: string
  title: ReactNode
  body: string
  image: string
  reverse?: boolean
  bullets?: readonly string[]
  children?: ReactNode
}) {
  return (
    <section className="ea-section">
      <div className={`ea-container grid items-center gap-12 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} body={body} />
          {bullets.length ? (
            <ul className="mt-7 space-y-3">
              {bullets.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13px] text-white/58">
                  <CheckMark />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {children}
        </Reveal>
        <Reveal delay={100}>
          <div className="overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0d0d0d] p-2.5">
            <img src={image} alt="" className="w-full rounded-[20px] object-cover" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export { Icon }


