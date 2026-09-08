import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, FileText, KeyRound, Loader2, PenLine, Rocket, TrendingUp, Upload } from 'lucide-react'
import { publishScheduledPosts, seedStaticPosts, useAllPosts } from '../../lib/blogStore'
import { useAutoPostConfig } from '../../lib/autoPost'

function dueInLabel(cfg: ReturnType<typeof useAutoPostConfig>): string {
  if (!cfg?.enabled) return 'paused'
  if (!cfg.lastRunAt) return 'due now'
  const diff = cfg.lastRunAt.getTime() + cfg.intervalHours * 3600_000 - Date.now()
  if (diff <= 0) return 'due now'
  const mins = Math.ceil(diff / 60_000)
  return mins < 60 ? `next in ${mins}m` : `next in ${Math.ceil(mins / 60)}h`
}

function Stat({ label, value, icon: Icon, tone }: { label: string; value: number | string; icon: typeof FileText; tone: string }) {
  return (
    <div className="glass flex items-center gap-4 rounded-2xl p-5 transition-shadow hover:shadow-md">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${tone}`}>
        <Icon size={18} />
      </span>
      <div>
        <p className="text-2xl font-extrabold leading-none text-ink">{value}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</p>
      </div>
    </div>
  )
}

export default function Overview() {
  const posts = useAllPosts()
  const autoCfg = useAutoPostConfig()
  const [publishing, setPublishing] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [notice, setNotice] = useState('')

  // Publish any due scheduled posts when the dashboard opens
  useEffect(() => {
    void (async () => {
      setPublishing(true)
      try {
        const n = await publishScheduledPosts()
        if (n > 0) setNotice(`${n} scheduled post(s) just went live.`)
      } finally {
        setPublishing(false)
      }
    })()
  }, [])

  const stats = useMemo(
    () => ({
      published: posts.filter((p) => p.status === 'published').length,
      drafts: posts.filter((p) => p.status === 'draft').length,
      scheduled: posts.filter((p) => p.status === 'scheduled').length,
      ai: posts.filter((p) => p.aiGenerated).length,
    }),
    [posts],
  )

  const recent = posts.slice(0, 5)

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Overview</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Your content command center. {publishing && <span className="inline-flex items-center gap-1"><Loader2 size={11} className="animate-spin" /> Checking schedule…</span>}
      </p>

      {notice && (
        <div className="mt-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-3.5 text-sm font-medium text-emerald-700">{notice}</div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Published" value={stats.published} icon={Rocket} tone="bg-gradient-to-br from-emerald-500 to-emerald-700" />
        <Stat label="Drafts" value={stats.drafts} icon={FileText} tone="bg-gradient-to-br from-amber-500 to-amber-600" />
        <Stat label="Scheduled" value={stats.scheduled} icon={TrendingUp} tone="bg-gradient-to-br from-sky-500 to-sky-700" />
        <Stat label="AI generated" value={stats.ai} icon={Bot} tone="bg-gradient-to-br from-primary to-navy" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_320px]">
        <section className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-ink">Recent activity</h2>
            <Link to="/admin/blog" className="font-mono text-[10px] font-bold uppercase tracking-wider text-frost hover:underline">
              View all →
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-frost/20 px-5 py-10 text-center">
              <p className="text-sm font-semibold text-ink">No content yet</p>
              <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-muted">
                Import the six existing site articles into Firestore, or start a fresh post.
              </p>
              <button
                type="button"
                onClick={() =>
                  void seedStaticPosts()
                    .then((n) => setNotice(n ? `Imported ${n} post(s).` : 'Already imported.'))
                    .finally(() => setSeeding(false))
                }
                onMouseDown={() => setSeeding(true)}
                disabled={seeding}
                className="mx-auto mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-frost/20 bg-white/80 px-5 text-xs font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-50"
              >
                {seeding ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                Import existing posts
              </button>
            </div>
          ) : (
            <ul className="mt-4 flex flex-col divide-y divide-frost/5">
              {recent.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <Link to={`/admin/blog/edit/${p.id}`} className="truncate text-sm font-semibold text-ink hover:text-primary">
                      {p.title}
                    </Link>
                    <p className="mt-0.5 flex items-center gap-2 text-[11px] text-muted">
                      {p.aiGenerated && <Bot size={11} className="shrink-0 text-frost" />}
                      {p.updatedAt ? p.updatedAt.toLocaleDateString() : ''} · {p.readingTime}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider ${
                      p.status === 'published' ? 'bg-emerald-500/10 text-emerald-700' : p.status === 'scheduled' ? 'bg-sky-500/10 text-sky-700' : 'bg-amber-500/10 text-amber-700'
                    }`}
                  >
                    {p.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted">Quick actions</p>
          {autoCfg && (
            <div className="rounded-2xl border border-frost/15 bg-white/70 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Bot size={15} className={autoCfg.enabled ? 'text-frost' : 'text-muted/50'} />
                  AI autopilot
                </p>
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider ${
                    autoCfg.enabled ? 'bg-emerald-500/10 text-emerald-700' : 'bg-frost/10 text-muted'
                  }`}
                >
                  {dueInLabel(autoCfg)}
                </span>
              </div>
              {autoCfg.enabled && (
                <>
                  <p className="mt-2 text-[11px] leading-relaxed text-muted">
                    {autoCfg.lastRunAt ? (
                      <>Last run {autoCfg.lastRunAt.toLocaleString()}</>
                    ) : (
                      'No run yet — a draft is generated the next time the dashboard is open.'
                    )}
                    {autoCfg.lastPosts[0] ? <> · last: “{autoCfg.lastPosts[0].title}”</> : ''}
                  </p>
                  {autoCfg.lastError && (
                    <p className="mt-2 rounded-xl bg-red-500/10 px-3 py-2 text-[11px] font-medium text-red-600">
                      Last attempt failed: {autoCfg.lastError}
                    </p>
                  )}
                </>
              )}
              <Link
                to="/admin/seo"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-frost/10 px-4 py-1.5 text-[11px] font-bold text-primary transition-colors hover:bg-frost/20"
              >
                Configure →
              </Link>
            </div>
          )}
          {[
            { to: '/admin/blog/new', icon: PenLine, title: 'Write a new post', desc: 'Rich editor + AI assistant' },
            { to: '/admin/blog', icon: FileText, title: 'Manage blog', desc: 'Drafts, schedule & publishing' },
            { to: '/admin/seo', icon: KeyRound, title: 'SEO tools', desc: 'Keywords, trends, autopilot' },
          ].map((a) => (
            <Link
              key={a.to}
              to={a.to}
              className="gradient-card group flex items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-navy text-white">
                <a.icon size={17} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink group-hover:text-primary">{a.title}</p>
                <p className="mt-0.5 text-[11px] text-muted">{a.desc}</p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  )
}
