import { useMemo } from 'react'
import { AlertCircle, CheckCircle2, Gauge } from 'lucide-react'
import { analyzeSeo, type SeoReport } from '../../lib/aiContent'

type Props = {
  title: string
  slug: string
  metaTitle: string
  metaDescription: string
  focusKeyword: string
  html: string
  onKeywordChange?: (kw: string) => void
}

export default function SeoAnalyzer({ title, slug, metaTitle, metaDescription, focusKeyword, html, onKeywordChange }: Props) {
  const report: SeoReport = useMemo(
    () => analyzeSeo({ title, slug, metaTitle, metaDescription, focusKeyword, html }),
    [title, slug, metaTitle, metaDescription, focusKeyword, html],
  )

  const color = report.score >= 80 ? 'text-emerald-600' : report.score >= 50 ? 'text-amber-600' : 'text-red-500'
  const ring = report.score >= 80 ? '#059669' : report.score >= 50 ? '#d97706' : '#ef4444'

  return (
    <div className="glass rounded-3xl p-5">
      <div className="flex items-center gap-4">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
          style={{ background: `conic-gradient(${ring} ${report.score}%, rgba(22,51,84,0.08) ${report.score}%)` }}
        >
          <div className="flex h-[52px] w-[52px] flex-col items-center justify-center rounded-full bg-white">
            <span className={`text-lg font-extrabold leading-none ${color}`}>{report.score}</span>
            <Gauge size={10} className="mt-0.5 text-muted" />
          </div>
        </div>
        <div>
          <p className="text-sm font-bold text-ink">SEO score</p>
          <p className="text-[11px] text-muted">
            {report.wordCount} words · {report.readingTime}
          </p>
        </div>
      </div>

      {onKeywordChange && (
        <input
          value={focusKeyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Focus keyword (e.g. ai agents for business)"
          className="mt-4 h-10 w-full rounded-xl border border-frost/15 bg-white/80 px-3 text-sm text-ink placeholder:text-muted/50 focus:border-frost/40 focus:outline-none focus:ring-0"
        />
      )}

      <ul className="mt-4 flex flex-col gap-2.5">
        {report.checks.map((c) => (
          <li key={c.id} className="flex items-start gap-2.5">
            {c.ok ? (
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-400" />
            )}
            <div className="min-w-0">
              <p className={`text-xs font-semibold ${c.ok ? 'text-muted' : 'text-ink'}`}>
                {c.label}
                {!c.ok && c.weight >= 10 && <span className="ml-1.5 font-mono text-[8px] uppercase tracking-wider text-red-400">high impact</span>}
              </p>
              <p className="truncate text-[11px] text-muted/80">{c.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
