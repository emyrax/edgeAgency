import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, FileText, Loader2, Pencil, Plus, Rocket, Search, Trash2, Upload } from 'lucide-react'
import { deletePost, seedStaticPosts, useAllPosts, type AdminBlogPost, type PostStatus } from '../../lib/blogStore'

const STATUS_STYLE: Record<PostStatus, string> = {
  draft: 'bg-amber-500/10 text-amber-700',
  scheduled: 'bg-sky-500/10 text-sky-700',
  published: 'bg-emerald-500/10 text-emerald-700',
}

function fmt(d: Date | null): string {
  if (!d) return '—'
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function BlogManager() {
  const posts = useAllPosts()
  const [filter, setFilter] = useState<'all' | PostStatus>('all')
  const [search, setSearch] = useState('')
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [seeding, setSeeding] = useState(false)
  const [seedNotice, setSeedNotice] = useState('')

  const visible = posts.filter((p) => {
    if (filter !== 'all' && p.status !== filter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      return p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
    }
    return true
  })

  const counts = {
    all: posts.length,
    published: posts.filter((p) => p.status === 'published').length,
    draft: posts.filter((p) => p.status === 'draft').length,
    scheduled: posts.filter((p) => p.status === 'scheduled').length,
  }

  const onDelete = async (id: string) => {
    setConfirmId(null)
    try {
      await deletePost(id)
    } catch (err) {
      setSeedNotice((err as Error).message)
    }
  }

  const onSeed = async () => {
    setSeeding(true)
    setSeedNotice('')
    try {
      const n = await seedStaticPosts()
      setSeedNotice(n ? `Imported ${n} existing blog post(s) into Firestore.` : 'Blog posts already exist in Firestore.')
    } catch (err) {
      setSeedNotice((err as Error).message)
    } finally {
      setSeeding(false)
    }
  }

  const tabCls = (active: boolean) =>
    `rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${
      active ? 'bg-gradient-to-r from-primary to-navy text-white' : 'bg-white/70 text-muted hover:text-ink border border-frost/15'
    }`

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">Blog</h1>
          <p className="mt-2 text-sm text-muted">Write, optimize and publish. Posts go live the moment they're published.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {counts.all === 0 && (
            <button
              type="button"
              onClick={() => void onSeed()}
              disabled={seeding}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-frost/20 bg-white/80 px-5 text-xs font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-50"
            >
              {seeding ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              Import existing posts
            </button>
          )}
          <Link
            to="/admin/blog/new"
            className="btn-glow inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-5 text-xs font-bold text-white transition-transform duration-200 hover:scale-[1.03]"
          >
            <Plus size={14} />
            New post
          </Link>
        </div>
      </div>

      {(seedNotice || confirmId === null) && seedNotice && (
        <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700">
          {seedNotice}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'published', 'draft', 'scheduled'] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={tabCls(filter === f)}>
              {f} ({counts[f]})
            </button>
          ))}
        </div>
        <div className="flex h-9 w-full max-w-xs items-center gap-2 rounded-full border border-frost/15 bg-white/70 px-4">
          <Search size={14} className="shrink-0 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or tag…"
            aria-label="Search posts"
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0"
          />
        </div>
      </div>

      <div className="glass mt-5 overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-frost/10 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <th className="px-5 py-4">Post</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p: AdminBlogPost) => (
                <tr key={p.id} className="border-b border-frost/5 transition-colors last:border-0 hover:bg-frost/5">
                  <td className="max-w-[380px] px-5 py-4">
                    <p className="flex items-center gap-2 truncate font-semibold text-ink">
                      {p.title}
                      {p.aiGenerated && <Bot size={13} className="shrink-0 text-frost" />}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted">
                      /{p.slug} · {p.readingTime}
                      {p.seo.focusKeyword ? ` · "${p.seo.focusKeyword}"` : ''}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLE[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted">{fmt(p.publishedAt ?? p.scheduledAt)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      {p.status !== 'published' && (
                        <button
                          type="button"
                          onClick={() =>
                            void import('../../lib/blogStore').then(async ({ savePost }) => {
                              const { id, createdAt, updatedAt, ...postInput } = p
                              await savePost({ ...postInput, status: 'published', publishedAt: p.publishedAt ?? new Date() }, id)
                            })
                          }
                          className="rounded-full p-2 text-emerald-600 transition-colors hover:bg-emerald-500/10"
                          title="Publish now"
                        >
                          <Rocket size={15} />
                        </button>
                      )}
                      <a
                        href={`/blog/${p.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full p-2 text-muted transition-colors hover:bg-frost/10 hover:text-ink"
                        title="View on site"
                      >
                        <FileText size={15} />
                      </a>
                      <Link
                        to={`/admin/blog/edit/${p.id}`}
                        className="rounded-full p-2 text-primary transition-colors hover:bg-frost/10"
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setConfirmId(p.id)}
                        className="rounded-full p-2 text-red-500 transition-colors hover:bg-red-500/10"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-muted">
                    {posts.length === 0
                      ? 'No posts in Firestore yet — import the existing six or write a new one.'
                      : 'No posts match this filter.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {confirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/40 p-4 backdrop-blur-sm">
          <div className="panel w-full max-w-sm rounded-3xl p-6 text-center">
            <Trash2 size={22} className="mx-auto text-red-500" />
            <p className="mt-3 text-sm font-bold text-ink">Delete this post?</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">This permanently removes it from Firestore. Published pages will 404 immediately.</p>
            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => setConfirmId(null)} className="h-10 flex-1 rounded-xl border border-frost/20 bg-white/80 text-xs font-bold text-ink transition-colors hover:bg-frost/5">
                Cancel
              </button>
              <button type="button" onClick={() => void onDelete(confirmId)} className="h-10 flex-1 rounded-xl bg-red-500 text-xs font-bold text-white transition-transform hover:scale-[1.02]">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
