import { ArrowRight, ClipboardCheck, FileSearch, KeyRound, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'
import OnboardingConsole from './OnboardingConsole'
import SectionHead from './SectionHead'

const PRODUCT_STEPS = [
  {
    icon: ClipboardCheck,
    title: 'Intake',
    copy: 'A manager submits a start date and role. The plan is built from policy, not memory.',
  },
  {
    icon: ShieldCheck,
    title: 'Approve',
    copy: 'Requests route to the right owner. High-impact access always stops for a human.',
  },
  {
    icon: KeyRound,
    title: 'Provision',
    copy: 'Accounts, roles and notifications are created across the stack with an audit trail.',
  },
  {
    icon: FileSearch,
    title: 'Prove',
    copy: 'Every request, approval and provisioning event is logged and exportable.',
  },
]

export default function EdgeProductSection() {
  return (
    <section id="edge-onboarding" className="relative overflow-hidden bg-[#111722] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 hero-atmosphere-dark opacity-80" aria-hidden />
      <div className="pointer-events-none absolute inset-0 hero-grid-dark opacity-25" aria-hidden />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-16">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#9bd6eb]/20 bg-[#9bd6eb]/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9bd6eb]">
                Edge Product 01
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">Packaged from client work</span>
            </div>

            <SectionHead
              kicker="Edge Onboarding"
              title="Onboarding that runs itself."
              description="The onboarding systems we build for clients, packaged for teams that need day one to work without adding ops headcount."
              tone="dark"
              className="mt-6"
            />

            <FadeIn delay={0.05}>
              <div className="mt-8 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                {PRODUCT_STEPS.map(({ icon: Icon, title, copy }) => (
                  <div key={title} className="border-t border-white/10 pt-3">
                    <div className="flex items-center gap-2 text-[11.5px] font-semibold text-white/85">
                      <Icon size={13} className="text-[#9bd6eb]" />
                      {title}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">{copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/get-started?service=onboarding"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-[12.5px] font-semibold text-[#111722] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#eaf2fa]"
                >
                  Scope Edge Onboarding
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#work"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 px-5 text-[12.5px] font-semibold text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  See the workflow pattern
                </a>
              </div>

              <p className="mt-4 text-[10.5px] text-white/30">
                Works with Google Workspace, Microsoft 365, Okta, Slack, GitHub and the rest of your stack.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.08} y={24}>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(155,214,235,0.12),transparent_70%)] blur-2xl" />
              <OnboardingConsole />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
