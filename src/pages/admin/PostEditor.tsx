import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, CalendarClock, Eye, Loader2, Rocket, Save } from 'lucide-react'
import RichEditor from '../../components/admin/RichEditor'
import AiAssistant from '../../components/admin/AiAssistant'
import SeoAnalyzer from '../../components/admin/SeoAnalyzer'
import {
  estimateReadingTime,
  savePost,
  slugify,
  type PostStatus,
  type SavePostInput,
} from '../../lib/blogStore'

type DraftState = {
  title: string
  slug: string
  excerpt: string
  author: string
  authorRole: string
  tags: string
  status: PostStatus
  content: string
  scheduledAt: string // datetime-local
  metaTitle: string
  metaDescription: string
  ogImage: string
  focusKeyword: string
}

const EMPTY: DraftState = {
  title: '',
  slug: '',
  excerpt: '',
  author: 'The Edge Agent Team',
  authorRole: 'AI-Native Agency',
  tags: '',
  status: 'draft',
  content: '',
  scheduledAt: '',
  metaTitle: '',
  metaDescription: '',
  ogImage: '',
  focusKeyword: '',
}

const inputCls =
  'h-10 w-full rounded-xl border border-frost/15 bg-white/80 px-3 text-sm text-ink placeholder:text-muted/50 focus:border-frost/40 focus:outline-none focus:ring-0'
const label = 'font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted'

export default function PostEditor() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [post, setPost] = useState<DraftState>(EMPTY)
  const [postId, setPostId] = useState<string | undefined>(id)
  const [aiGenerated, setAiGenerated] = useState(false)
  const [publishedAt, setPublishedAt] = useState<Date | null>(null)
  const [saving, setSaving] = useState(false)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [dirty, setDirty] = useState(false)
  const loadedIdRef = useRef<string | undefined>(undefined)

  // Load existing post once
  useEffect(() => {
    if (!id || loadedIdRef.current === id) return
    loadedIdRef.current = id
    void (async () => {
      try {
        const { getFirebase } = await import('../../lib/firebase')
        const { doc, getDoc } = await import('firebase/firestore')
        const { db } = getFirebase()
        if (!db) return
        const snap = await getDoc(doc(db, 'blogPosts', id))
        if (!snap.exists()) {
          setError('Post not found.')
          return
        }
        const d = snap.data()
        setPost({
          title: d.title ?? '',
          slug: d.slug ?? '',
          excerpt: d.excerpt ?? '',
          author: d.author ?? 'The Edge Agent Team',
          authorRole: d.authorRole ?? 'AI-Native Agency',
          tags: Array.isArray(d.tags) ? d.tags.join(', ') : '',
          status: (d.status as PostStatus) ?? 'draft',
          content: d.content ?? '',
          scheduledAt:
            d.scheduledAt?.toDate?.().toISOString().slice(0, 16) ?? '',
          metaTitle: d.seo?.metaTitle ?? '',
          metaDescription: d.seo?.metaDescription ?? '',
          ogImage: d.seo?.ogImage ?? '',
          focusKeyword: d.seo?.focusKeyword ?? '',
        })
        setAiGenerated(d.aiGenerated === true)
        setPublishedAt(d.publishedAt?.toDate?.() ?? null)
        setPostId(snap.id)
      } catch (err) {
        setError((err as Error).message)
      }
    })()
  }, [id])

  // Auto-generate a draft when arriving with ?topic= from the trend explorer
  const autoRanRef = useRef(false)
  useEffect(() => {
    if (id || autoRanRef.current) return
    const topic = searchParams.get('topic')?.trim()
    if (!topic) return
    if (!(import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim()) {
      setError('Gemini API key missing — cannot auto-generate. Add VITE_GEMINI_API_KEY.')
      return
    }
    autoRanRef.current = true
    setAiGenerating(true)
    void import('../../lib/aiContent')
      .then(({ generateDraft, generateMetaTags }) =>
        generateDraft(topic).then(async (html) => ({
          html,
          meta: await generateMetaTags(topic, html).catch(() => null),
        })),
      )
      .then(({ html, meta }) => {
        setAiGenerated(true)
        setPost((p) => ({
          ...p,
          title: topic,
          slug: slugify(topic),
          content: html,
          excerpt: meta?.metaDescription ?? '',
          metaTitle: meta?.metaTitle ?? '',
          metaDescription: meta?.metaDescription ?? '',
          tags: meta?.tags.join(', ') ?? '',
        }))
        setNotice('AI draft generated. Review, edit and publish when ready.')
      })
      .catch((err) => setError(`Auto-generation failed (${(err as Error).message}).`))
      .finally(() => setAiGenerating(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, searchParams])

  const patch = (fields: Partial<DraftState>) => {
    setPost((p) => ({ ...p, ...fields }))
    setDirty(true)
    setNotice('')
  }

  const doSave = async (statusOverride?: PostStatus): Promise<void> => {
    setError('')
    if (!post.title.trim()) {
      setSaving(false)
      setError('A title is required before saving.')
      return
    }
    if (statusOverride === 'published' && !window.confirm('Publish this post live to the blog?')) return
    const status = statusOverride ?? post.status
    setSaving(true)
    try {
      const savedId = await savePost(
        {
          title: post.title.trim(),
          slug: (post.slug.trim() || slugify(post.title)) ,
          excerpt: post.excerpt.trim(),
          content: post.content,
          author: post.author.trim() || 'The Edge Agent Team',
          authorRole: post.authorRole.trim(),
          tags: post.tags.split(',').map((t) => t.trim()).filter(Boolean),
          status,
          publishedAt: status === 'published' ? (publishedAt ?? new Date()) : null,
          scheduledAt: status === 'scheduled' && post.scheduledAt ? new Date(post.scheduledAt) : null,
          readingTime: estimateReadingTime(post.content),
          seo: {
            metaTitle: post.metaTitle.trim() || post.title.slice(0, 60),
            metaDescription: post.metaDescription.trim() || post.excerpt.slice(0, 158),
            ogImage: post.ogImage.trim(),
            focusKeyword: post.focusKeyword.trim(),
          },
          aiGenerated,
        },
        postId,
      )
      setPostId(savedId)
      setPublishedAt(status === 'published' ? (publishedAt ?? new Date()) : null)
      if (statusOverride) patch({ status })
      else setPost((p) => ({ ...p, status }))
      setDirty(false)
      setNotice(`Saved · ${status}`)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  // Debounced autosave for drafts
  useEffect(() => {
    if (!dirty || !post.title.trim() || !postId) return
    const t = setTimeout(() => void doSave(), 12_000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dirty, post])

  const previewUrl = useMemo(() => `/blog/${post.slug || slugify(post.title)}`, [post.slug, post.title])

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/blog')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-frost/15 text-muted transition-colors hover:text-frost"
            aria-label="Back to posts"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-ink sm:text-2xl">{id ? 'Edit post' : 'New post'}</h1>
            {aiGenerated && (
              <span className="mt-0.5 inline-flex rounded-full bg-frost/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-frost">
                AI generated draft
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {post.status !== 'draft' && (
            <span className={`rounded-full px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
              post.status === 'published' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-sky-500/10 text-sky-700'
            }`}>
              {post.status}
            </span>
          )}
          <button
            type="button"
            onClick={() => void doSave()}
            disabled={saving}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-frost/20 bg-white/80 px-5 text-xs font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-50"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            Save
          </button>
          {post.scheduledAt && (
            <button
              type="button"
              onClick={() => void doSave('scheduled')}
              disabled={saving}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-5 text-xs font-bold text-sky-700 transition-colors hover:bg-sky-500/20 disabled:opacity-50"
            >
              <CalendarClock size={14} />
              Schedule
            </button>
          )}
          <button
            type="button"
            onClick={() => void doSave('published')}
            disabled={saving}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-5 text-xs font-bold text-white transition-transform duration-200 hover:scale-[1.03] disabled:opacity-50 disabled:hover:scale-100"
          >
            <Rocket size={14} />
            Publish
          </button>
        </div>
      </div>

      {(notice || error) && (
        <div
          className={`mt-4 rounded-2xl px-4 py-3 text-sm font-medium ${
            error ? 'border border-red-500/20 bg-red-500/10 text-red-600' : 'border border-emerald-500/25 bg-emerald-500/10 text-emerald-700'
          }`}
        >
          {error || notice}
        </div>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* Left column: fields + editor */}
        <div className="flex min-w-0 flex-col gap-5">
          <input
            value={post.title}
            onChange={(e) =>
              patch({ title: e.target.value, slug: !postId || !post.slug ? slugify(e.target.value) : post.slug })
            }
            placeholder="Post title…"
            maxLength={120}
            className="w-full rounded-2xl border border-frost/15 bg-white px-5 py-4 text-lg font-extrabold text-ink placeholder:text-muted/40 focus:border-frost/40 focus:outline-none focus:ring-0 sm:text-xl"
          />
          {aiGenerating && (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-frost/20 bg-frost/5 px-5 py-10 text-sm font-semibold text-primary">
              <Loader2 size={18} className="animate-spin" />
              EDGE AI is writing your draft… this can take up to a minute.
            </div>
          )}
          {!aiGenerating && (
            <RichEditor content={post.content} onChange={(html) => patch({ content: html })} />
          )}

          {/* SEO metadata */}
          <section className="glass rounded-3xl p-5">
            <p className={`${label} mb-3`}>SEO &amp; social</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <span className={label}>SEO title ({post.metaTitle.length}/65)</span>
                <input value={post.metaTitle} onChange={(e) => patch({ metaTitle: e.target.value })} maxLength={70} placeholder="Defaults to post title" className={inputCls} />
              </div>
              <div className="flex flex-col gap-1">
                <span className={label}>URL slug</span>
                <input value={post.slug} onChange={(e) => patch({ slug: slugify(e.target.value) })} placeholder="auto-from-title" className={`${inputCls} font-mono text-xs`} />
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <span className={label}>Meta description ({post.metaDescription.length}/160)</span>
                <textarea value={post.metaDescription} onChange={(e) => patch({ metaDescription: e.target.value })} rows={2} maxLength={165} placeholder="Search result snippet — defaults to excerpt" className={`${inputCls} h-auto py-2`} />
              </div>
              <div className="flex flex-col gap-1">
                <span className={label}>OG image URL</span>
                <input value={post.ogImage} onChange={(e) => patch({ ogImage: e.target.value })} placeholder="/og-default.png" className={inputCls} />
              </div>
              <div className="flex flex-col gap-1">
                <span className={label}>Tags (comma separated)</span>
                <input value={post.tags} onChange={(e) => patch({ tags: e.target.value })} placeholder="AI Agents, Strategy" className={inputCls} />
              </div>
            </div>
          </section>
        </div>

        {/* Right column: AI + analyzer + settings */}
        <div className="flex min-w-0 flex-col gap-5">
          <SeoAnalyzer
            title={post.title}
            slug={post.slug}
            metaTitle={post.metaTitle}
            metaDescription={post.metaDescription}
            focusKeyword={post.focusKeyword}
            html={post.content}
            onKeywordChange={(kw) => patch({ focusKeyword: kw })}
          />

          <section className="glass rounded-3xl p-5">
            <p className={`${label} mb-3`}>Publishing</p>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <span className={label}>Status</span>
                <select value={post.status} onChange={(e) => patch({ status: e.target.value as PostStatus })} className={`${inputCls} h-10`}>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>
              </div>
              {post.status === 'scheduled' && (
                <div className="flex flex-col gap-1">
                  <span className={label}>Publish at</span>
                  <input type="datetime-local" value={post.scheduledAt} onChange={(e) => patch({ scheduledAt: e.target.value })} className={inputCls} />
                </div>
              )}
              <div className="flex flex-col gap-1">
                <span className={label}>Excerpt</span>
                <textarea value={post.excerpt} onChange={(e) => patch({ excerpt: e.target.value })} rows={3} maxLength={220} placeholder="Short summary shown on cards" className={`${inputCls} h-auto py-2`} />
              </div>
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-frost/20 bg-white/70 px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-frost/5"
              >
                <Eye size={14} />
                View on site
              </a>
              <p className="text-[10px] leading-relaxed text-muted/70">
                Drafts autosave every ~12s after changes. Scheduled posts publish automatically when the dashboard is open.
              </p>
            </div>
          </section>

          <AiAssistant
            html={post.content}
            title={post.title}
            onApplyContent={(html) => patch({ content: html })}
            onApplyOutline={(headings) => {
              const skeleton = headings.map((h) => `<h2>${h}</h2><p></p>`).join('\n')
              patch({ content: `<p></p>\n${skeleton}` })
            }}
            onApplyMeta={(m) => patch({ metaTitle: m.metaTitle, metaDescription: m.metaDescription, tags: m.tags.join(', ') })}
            onApplyExcerpt={(excerpt) => patch({ excerpt })}
          />
        </div>
      </div>
    </div>
  )
}

export type { SavePostInput }
