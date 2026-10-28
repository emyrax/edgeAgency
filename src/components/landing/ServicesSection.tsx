import { ArrowUpRight, Bot, Code2, Compass, Megaphone, Package, Workflow, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SERVICES, type Service } from '../../data/content'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'

const GLYPHS: Record<Service['glyph'], LucideIcon> = {
  compass: Compass,
  bot: Bot,
  workflow: Workflow,
  megaphone: Megaphone,
  code: Code2,
  package: Package,
}

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-[#f5f5f7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              kicker="What we build"
              title="One team across the full AI lifecycle."
              description="Six connected capabilities. We can start with the smallest useful system, then extend it into the operating layer your business runs on."
            />
            <FadeIn delay={0.05}>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Audit before architecture', 'Governed by design', 'Productize what works'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/[0.08] bg-white px-3 py-1.5 text-[10.5px] font-medium text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <Link
                to="/get-started"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2f62a1]"
              >
                Start with a working session
                <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </FadeIn>
          </div>

          <div className="border-t border-black/[0.1]">
            {SERVICES.map((service, index) => {
              const Icon = GLYPHS[service.glyph]
              return (
                <Link
                  key={service.id}
                  to={`/get-started?service=${service.id}`}
                  className="group block border-b border-black/[0.1] py-6 transition-colors hover:bg-white/55 sm:py-7"
                >
                  <div className="grid gap-3 sm:grid-cols-[38px_minmax(0,0.7fr)_minmax(0,1fr)_24px] sm:items-start sm:gap-4">
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-muted/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} strokeWidth={1.8} className="text-[#2f62a1]" />
                      <h3 className="font-display text-[clamp(1.3rem,2.3vw,1.85rem)] font-semibold tracking-[-0.04em] text-ink">
                        {service.title}
                      </h3>
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-ink/80">{service.tagline}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                        {service.points.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="hidden text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2f62a1] sm:block"
                    />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
