import { Check } from 'lucide-react'
import { ONBOARDING_STEPS } from '../../data/onboarding'

type ProgressRailProps = {
  current: number
  onStepClick: (step: number) => void
}

export default function ProgressRail({ current, onStepClick }: ProgressRailProps) {
  return (
    <>
      <div className="mb-6 lg:hidden">
        <div className="flex items-center justify-between text-[11px] font-medium text-muted">
          <span>
            Step {current + 1} of {ONBOARDING_STEPS.length}
          </span>
          <span>{ONBOARDING_STEPS[current].label}</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-black/[0.08]">
          <div
            className="h-full rounded-full bg-[#2f62a1] transition-[width] duration-500"
            style={{ width: `${((current + 1) / ONBOARDING_STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Project brief</p>
          <ol className="mt-5 space-y-1">
            {ONBOARDING_STEPS.map((step, index) => {
              const complete = index < current
              const active = index === current
              const clickable = index < current
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => (clickable ? onStepClick(index) : undefined)}
                    disabled={!clickable}
                    aria-current={active ? 'step' : undefined}
                    className={`flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left transition-colors ${
                      clickable ? 'hover:bg-black/[0.03]' : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold ${
                        complete
                          ? 'border-[#2f62a1] bg-[#2f62a1] text-white'
                          : active
                            ? 'border-[#2f62a1] bg-white text-[#2f62a1]'
                            : 'border-black/15 bg-white text-muted'
                      }`}
                    >
                      {complete ? <Check size={12} strokeWidth={2.6} /> : String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[12.5px] font-medium ${
                          active ? 'text-ink' : complete ? 'text-ink/70' : 'text-muted'
                        }`}
                      >
                        {step.label}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] leading-snug text-muted">{step.description}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="mt-6 rounded-xl border border-black/[0.08] bg-white p-3.5">
            <p className="text-[10.5px] leading-relaxed text-muted">
              Your answers are saved in this browser as you go. You can leave and come back without starting over.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

