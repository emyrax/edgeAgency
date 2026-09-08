import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, KeyRound, Loader2, PenLine, Play, TrendingUp, Zap } from 'lucide-react'
import { aiAvailable, getTrendingTopics, researchKeywords, type KeywordIdea, type TrendTopic } from '../../lib/aiContent'
import { DEFAULT_NICHES, runAutoPostOnce, saveAutoPostConfig, useAutoPostConfig } from '../../lib/autoPost'

type Tab = 'keywords' | 'trends' | 'pilot'

const inputCls =
  'h-11 w-full rounded-full border border-frost/15 bg-white/80 px-4 text-sm text-ink placeholder:text-muted/50 focus:border-frost/40 focus:outline-none focus:ring-0'
const label = 'font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted'

export default function SeoTools() {
  const [tab, setTab] = useState<Tab>('keywords')
  const navigate = useNavigate()
  const cfg = useAutoPostConfig()

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">SEO &amp; AI tools</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Research keywords, spot trending topics and let the AI agent draft posts on autopilot.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: 'keywords', label: 'Keyword research', icon: KeyRound },
            { id: 'trends', label: 'Trend explorer', icon: TrendingUp },
            { id: 'pilot', label: 'AI autopilot', icon: Bot },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
              tab === t.id ? 'bg-gradient-to-r from-primary to-navy text-white' : 'border border-frost/15 bg-white/70 text-muted hover:text-ink'
            }`}
          >
            <t.icon size={13} />
            {t.label}
          </button>
        ))}
      </div>

      {!aiAvailable() && (
        <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-5 py-4 text-sm text-amber-700">
          Gemini API key not configured. Add <code className="font-mono">VITE_GEMINI_API_KEY</code> to enable these tools.
        </div>
      )}

      {tab === 'keywords' && <KeywordPanel />}
      {tab === 'trends' && <TrendPanel onWrite={(topic) => navigate(`/admin/blog/new?topic=${encodeURIComponent(topic)}`)} />}
      {tab === 'pilot' && cfg !== null && <PilotPanel />}
    </div>
  )
}

function KeywordPanel() {
  const [seed, setSeed] = useState('')
  const [ideas, setIdeas] = useState<KeywordIdea[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const run = async () => {
    if (!seed.trim()) return
    setBusy(true)
    setError('')
    setIdeas([])
    try {
      setIdeas(await researchKeywords(seed.trim()))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const intentColor: Record<KeywordIdea['intent'], string> = {
    informational: 'bg-sky-500/10 text-sky-700',
    commercial: 'bg-violet-500/10 text-violet-700',
    transactional: 'bg-emerald-500/10 text-emerald-700',
    navigational: 'bg-amber-500/10 text-amber-700',
  }
  const diffColor: Record<KeywordIdea['difficulty'], string> = {
    low: 'text-emerald-600',
    medium: 'text-amber-600',
    high: 'text-red-500',
  }

  return (
    <section className="glass mt-6 rounded-3xl p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input value={seed} onChange={(e) => setSeed(e.target.value)} placeholder="Seed keyword or topic… e.g. ai automation for small business" className={inputCls} />
        <button type="button" onClick={() => void run()} disabled={busy || !seed.trim()} className="btn-glow inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100">
          {busy ? <Loader2 size={15} className="animate-spin" /> : <KeyRound size={15} />}
          Find keywords
        </button>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-xs text-red-600">{error}</p>}

      {ideas.length > 0 && (
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {ideas.map((k) => (
            <li key={k.keyword} className="rounded-2xl border border-frost/10 bg-white/70 p-4 transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-ink">{k.keyword}</p>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase ${intentColor[k.intent] ?? ''}`}>{k.intent}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{k.angle}</p>
              <p className={`mt-2 font-mono text-[10px] font-bold uppercase tracking-wider ${diffColor[k.difficulty]}`}>difficulty: {k.difficulty}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function TrendPanel({ onWrite }: { onWrite: (topic: string) => void }) {
  const [niches, setNiches] = useState(DEFAULT_NICHES.join(', '))
  const [topics, setTopics] = useState<TrendTopic[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const run = async () => {
    setBusy(true)
    setError('')
    try {
      setTopics(await getTrendingTopics(niches.split(',').map((s) => s.trim()).filter(Boolean)))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="glass mt-6 rounded-3xl p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input value={niches} onChange={(e) => setNiches(e.target.value)} placeholder="Niches, comma separated" aria-label="Niches" className={inputCls} />
        <button type="button" onClick={() => void run()} disabled={busy} className="btn-glow inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100">
          {busy ? <Loader2 size={15} className="animate-spin" /> : <TrendingUp size={15} />}
          Scan trends
        </button>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-xs text-red-600">{error}</p>}

      {topics.length > 0 && (
        <ul className="mt-6 flex flex-col gap-3">
          {topics.map((t, i) => (
            <li key={`${t.title}-${i}`} className="rounded-2xl border border-frost/10 bg-white/70 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{t.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{t.summary}</p>
                  {t.headline && t.headline !== t.title && (
                    <p className="mt-2 text-xs italic text-frost">Suggested headline: “{t.headline}”</p>
                  )}
                </div>
                <span className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl font-extrabold ${
                  t.relevance >= 80 ? 'bg-emerald-500/10 text-emerald-700' : t.relevance >= 60 ? 'bg-amber-500/10 text-amber-700' : 'bg-frost/10 text-muted'
                }`}>
                  {t.relevance}
                  <span className="font-mono text-[7px] uppercase tracking-wider">match</span>
                </span>
              </div>
              <button type="button" onClick={() => onWrite(t.headline || t.title)} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-frost/10 px-4 py-1.5 text-[11px] font-bold text-primary transition-colors hover:bg-frost/20">
                <PenLine size={12} />
                Draft this topic
              </button>
            </li>
          ))}
        </ul>
      )}

      {!topics.length && !busy && !error && (
        <p className="mt-6 text-center text-xs leading-relaxed text-muted/70">
          Trend insights are generated by Gemini from its knowledge of recent developments and demand patterns in your niches.
        </p>
      )}
    </section>
  )
}

function PilotPanel() {
  const initial = useAutoPostConfig()
  const [enabled, setEnabled] = useState(initial?.enabled ?? false)
  const [intervalHours, setIntervalHours] = useState(String(initial?.intervalHours ?? 24))
  const [wordCount, setWordCount] = useState(String(initial?.wordCount ?? 900))
  const [niches, setNiches] = useState((initial?.niches ?? DEFAULT_NICHES).join(', '))
  const [busy, setBusy] = useState<'save' | 'run' | null>(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const onSave = async () => {
    setBusy('save')
    setError('')
    setNotice('')
    try {
      await saveAutoPostConfig({
        enabled,
        intervalHours: Math.max(1, Number(intervalHours) || 24),
        wordCount: Math.max(300, Number(wordCount) || 900),
        niches: niches.split(',').map((s) => s.trim()).filter(Boolean),
      })
      setNotice(enabled ? 'Autopilot armed. A fresh AI draft is generated whenever you open this dashboard after the interval.' : 'Autopilot paused.')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(null)
    }
  }

  const onRunNow = async () => {
    setBusy('run')
    setError('')
    setNotice('')
    try {
      const r = await runAutoPostOnce(niches.split(',').map((s) => s.trim()).filter(Boolean), Number(wordCount) || 900)
      setNotice(`Draft created: “${r.title}” — review it under Blog → Drafts.`)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(null)
    }
  }

  return (
    <section className="glass mt-6 rounded-3xl p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-2 text-base font-bold text-ink">
            <Zap size={16} className="text-frost" />
            AI content agent
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            On schedule, the agent scans trending topics in your niches, writes a full SEO-aware article and files it as a
            <span className="font-semibold"> draft</span> for your review. Nothing is ever auto-published.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled(!enabled)}
          className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${enabled ? 'bg-gradient-to-r from-primary to-navy' : 'bg-frost/20'}`}
        >
          <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${enabled ? 'left-7' : 'left-1'}`} />
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className={label}>Interval (hours)</span>
          <input type="number" min={1} max={720} value={intervalHours} onChange={(e) => setIntervalHours(e.target.value)} className={inputCls} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Article length (words)</span>
          <input type="number" min={300} max={2500} step={100} value={wordCount} onChange={(e) => setWordCount(e.target.value)} className={inputCls} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Niches</span>
          <input value={niches} onChange={(e) => setNiches(e.target.value)} className={inputCls} />
        </label>
      </div>

      {(notice || error) && (
        <div className={`mt-4 rounded-2xl px-4 py-3 text-sm font-medium ${error ? 'border border-red-500/20 bg-red-500/10 text-red-600' : 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700'}`}>
          {error || notice}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => void onSave()} disabled={busy !== null} className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100">
          {busy === 'save' ? <Loader2 size={15} className="animate-spin" /> : null}
          Save autopilot settings
        </button>
        <button type="button" onClick={() => void onRunNow()} disabled={busy !== null} className="inline-flex h-11 items-center gap-2 rounded-full border border-frost/20 bg-white/80 px-6 text-sm font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-50">
          {busy === 'run' ? <Loader2 size={15} className="animate-spin" /> : <Play size={15} />}
          Generate one now
        </button>
      </div>

      {initial?.lastRunAt && (
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted/60">
          Last run: {initial.lastRunAt.toLocaleString()}
          {initial.lastGeneratedTitle ? ` · "${initial.lastGeneratedTitle}"` : ''}
        </p>
      )}
      {initial?.lastError && (
        <p className="mt-2 rounded-xl bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600">
          Last attempt failed: {initial.lastError}
          {initial.lastErrorAt ? ` (${initial.lastErrorAt.toLocaleString()})` : ''}
        </p>
      )}
    </section>
  )
}
