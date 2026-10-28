import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FOUNDER, SECURITY_STATS } from '../../data/content'
import { PROOF_WORKFLOWS } from '../../data/landing'
import FadeIn from './FadeIn'
import SectionHead from './SectionHead'
import founderImage from '../../assets/founder.jpg'

export default function ProofSection() {
  return (
    <section id="proof" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionHead
            kicker="Why this team"
            title="Operator judgment, not prompt tricks."
            description="AI systems fail in the seams between tools, teams and accountability. We build from first principles, with the operating context to know what deserves to exist."
          />
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-5">
          <FadeIn y={20}>
            <div className="overflow-hidden rounded-[26px] border border-black/[0.08] bg-[#111722]">
              <div className="grid sm:grid-cols-[190px_1fr]">
                <div className="relative h-56 sm:h-full">
                  <img
                    src={founderImage}
                    alt={`${FOUNDER.name}, ${FOUNDER.role}`}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111722]/70 via-transparent to-transparent sm:bg-gradient-to-r" />
                </div>
                <div className="flex flex-col justify-between p-6 text-white sm:p-7">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9bd6eb]/75">
                      Founder-led
                    </p>
                    <h3 className="mt-2 font-display text-[25px] font-semibold tracking-[-0.04em]">{FOUNDER.name}</h3>
                    <p className="mt-1 text-[11.5px] text-white/45">{FOUNDER.role}</p>
                    <p className="mt-5 border-l border-white/15 pl-4 text-[13px] leading-relaxed text-white/65">
                      “{FOUNDER.quote}”
                    </p>
                  </div>
                  <Link
                    to="/about"
                    className="group mt-6 inline-flex w-fit items-center gap-2 text-[11.5px] font-semibold text-[#9bd6eb] transition-colors hover:text-white"
                  >
                    Read the full story
                    <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-px border-t border-white/10 bg-white/10">
                {FOUNDER.credentials.slice(0, 4).map((credential) => (
                  <div key={credential.label} className="bg-[#111722] px-4 py-3">
                    <p className="text-[9.5px] font-medium leading-snug text-white/65">{credential.label}</p>
                    <p className="mt-1 text-[8.5px] text-white/30">{credential.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <div className="grid gap-4">
            <FadeIn delay={0.04} y={20}>
              <div className="rounded-[26px] border border-black/[0.08] bg-[#f5f5f7] p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">What we build against</p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {PROOF_WORKFLOWS.map((workflow) => (
                    <div key={workflow} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2f62a1]/10 text-[#2f62a1]">
                        <Check size={9} strokeWidth={2.5} />
                      </span>
                      <span className="text-[11.5px] leading-relaxed text-ink/70">{workflow}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <div className="grid gap-4 sm:grid-cols-2">
              <FadeIn delay={0.08} y={20}>
                <div className="h-full rounded-[26px] border border-black/[0.08] bg-white p-6">
                  <ShieldCheck size={18} className="text-[#2f62a1]" />
                  <p className="mt-3 font-display text-[18px] font-semibold tracking-[-0.03em] text-ink">
                    Guardrails before autonomy.
                  </p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-muted">
                    Permissions, approvals, logging and rollback are part of the first build — not a later cleanup.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.12} y={20}>
                <div className="h-full rounded-[26px] border border-black/[0.08] bg-[#111722] p-6 text-white">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">The standard</p>
                  <div className="mt-3 space-y-2.5">
                    {SECURITY_STATS.map((item) => (
                      <div key={item.stat}>
                        <p className="text-[11.5px] font-semibold text-white/80">{item.stat}</p>
                        <p className="text-[9.5px] text-white/35">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
