import { useState } from 'react'
import { Loader2, Sparkles, Wand2 } from 'lucide-react'
import {
  aiAvailable,
  generateDraft,
  generateMetaTags,
  generateOutline,
  generateExcerpt,
  optimizeForSeo,
  rewriteSelection,
} from '../../lib/aiContent'

type Props = {
  html: string
  title: string
  onApplyContent: (html: string) => void
  onApplyOutline: (headings: string[]) => void
  onApplyMeta: (meta: { metaTitle: string; metaDescription: string; tags: string[] }) => void
  onApplyExcerpt: (excerpt: string) => void
}

type Mode = 'idle' | 'draft' | 'outline' | 'seo' | 'rewrite' | 'meta' | 'excerpt'

export default function AiAssistant({ html, title, onApplyContent, onApplyOutline, onApplyMeta, onApplyExcerpt }: Props) {
  const [mode, setMode] = useState<Mode>('idle')
  const [topic, setTopic] = useState('')
  const [keyword, setKeyword] = useState('')
  const [instruction, setInstruction] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ kind: 'content' | 'outline'; html?: string; headings?: string[] } | null>(null)

  const busy = mode !== 'idle'
  const disabled = !aiAvailable()

  const guard = () => {
    if (!aiAvailable()) {
      setError('Gemini API key missing. Add VITE_GEMINI_API_KEY to your environment.')
      return false
    }
    return true
  }

  const run = async (next: Mode, fn: () => Promise<void>) => {
    if (!guard()) return
    setError('')
    setMode(next)
    setResult(null)
    try {
      await fn()
    } catch (err) {
      const msg = (err as Error).message
      setError(
        msg === 'missing-key'
          ? 'Gemini API key is not configured.'
          : msg.startsWith('gemini-')
            ? `AI request failed (${msg}). Try again shortly.`
            : 'AI generation failed. Try again.',
      )
    } finally {
      setMode('idle')
    }
  }

  const doDraft = () =>
    void run('draft', async () => {
      if (!topic.trim()) throw new Error('Topic required')
      const out = await generateDraft(topic.trim(), keyword.trim() || undefined)
      onApplyContent(out)
      setResult({ kind: 'content', html: out })
    })

  const doOutline = () =>
    void run('outline', async () => {
      if (!topic.trim()) throw new Error('Topic required')
      const headings = await generateOutline(topic.trim())
      onApplyOutline(headings)
      setResult({ kind: 'outline', headings })
    })

  const doSeo = () =>
    void run('seo', async () => {
      if (!keyword.trim()) throw new Error('Keyword required')
      if (!html.trim()) throw new Error('Nothing to optimize yet')
      const out = await optimizeForSeo(html, keyword.trim())
      onApplyContent(out)
      setResult({ kind: 'content', html: out })
    })

  const doRewrite = () =>
    void run('rewrite', async () => {
      if (!instruction.trim()) throw new Error('Instruction required')
      if (!html.trim()) throw new Error('Nothing to rewrite yet')
      const out = await rewriteSelection(html, instruction.trim())
      onApplyContent(out)
      setResult({ kind: 'content', html: out })
    })

  const doMeta = () =>
    void run('meta', async () => {
      if (!title.trim()) throw new Error('Add a title first')
      const meta = await generateMetaTags(title.trim(), html || title)
      onApplyMeta(meta)
    })

  const doExcerpt = () =>
    void run('excerpt', async () => {
      if (!title.trim()) throw new Error('Add a title first')
      const excerpt = await generateExcerpt(title.trim(), html || title)
      onApplyExcerpt(excerpt)
    })

  const inputCls =
    'h-10 w-full rounded-xl border border-frost/15 bg-white/80 px-3 text-sm text-ink placeholder:text-muted/50 focus:border-frost/40 focus:outline-none focus:ring-0'

  const actionBtn =
    'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-navy px-4 py-2.5 text-xs font-bold text-white transition-transform duration-200 hover:scale-[1.02] disabled:opacity-40 disabled:hover:scale-100'

  const label = 'font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted'

  return (
    <aside className="glass flex h-fit flex-col gap-5 rounded-3xl p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-frost to-primary text-white">
          <Sparkles size={16} />
        </span>
        <div>
          <p className="text-sm font-bold text-ink">EDGE AI Writer</p>
          <p className="text-[11px] leading-tight text-muted">Gemini-powered content engine</p>
        </div>
      </div>

      {disabled && (
        <p className="rounded-xl bg-amber-500/10 px-3 py-2.5 text-[11px] leading-relaxed text-amber-700">
          Set <code className="font-mono">VITE_GEMINI_API_KEY</code> in your environment to enable AI features.
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <span className={label}>Topic</span>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. How SMBs use AI agents" className={inputCls} />
        <span className={label}>Focus keyword (optional)</span>
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g. ai agents for business" className={inputCls} />
        <button type="button" onClick={doDraft} disabled={busy || !topic.trim()} className={`${actionBtn} mt-1`}>
          {mode === 'draft' ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
          Write full draft
        </button>
        <button type="button" onClick={doOutline} disabled={busy || !topic.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-frost/20 bg-white/70 px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-40">
          {mode === 'outline' ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
          Generate outline skeleton
        </button>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-frost/10 pt-4">
        <span className={label}>Optimize whole post for keyword</span>
        <div className="flex gap-2">
          <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="keyword" className={inputCls} />
          <button type="button" onClick={doSeo} disabled={busy || !keyword.trim()} className="shrink-0 rounded-xl bg-frost/10 px-3 text-primary transition-colors hover:bg-frost/20 disabled:opacity-40" aria-label="SEO optimize">
            {mode === 'seo' ? <Loader2 size={15} className="animate-spin" /> : <Wand2 size={15} />}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-frost/10 pt-4">
        <span className={label}>Custom instruction (rewrites post)</span>
        <textarea
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          rows={3}
          placeholder='e.g. "make it more conversational", "add a section about pricing"'
          className={`${inputCls} h-auto py-2.5`}
        />
        <button type="button" onClick={doRewrite} disabled={busy || !instruction.trim()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-frost/20 bg-white/70 px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-frost/5 disabled:opacity-40">
          {mode === 'rewrite' ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
          Rewrite post
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-frost/10 pt-4">
        <button type="button" onClick={doMeta} disabled={busy || !title.trim()} className="rounded-xl bg-frost/10 px-3 py-2 text-[11px] font-bold text-primary transition-colors hover:bg-frost/20 disabled:opacity-40">
          {mode === 'meta' ? <Loader2 size={13} className="mx-auto animate-spin" /> : 'AI meta tags'}
        </button>
        <button type="button" onClick={doExcerpt} disabled={busy || !title.trim()} className="rounded-xl bg-frost/10 px-3 py-2 text-[11px] font-bold text-primary transition-colors hover:bg-frost/20 disabled:opacity-40">
          {mode === 'excerpt' ? <Loader2 size={13} className="mx-auto animate-spin" /> : 'AI excerpt'}
        </button>
      </div>

      {result?.kind === 'outline' && (
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3">
          <p className="text-[11px] font-semibold text-emerald-700">Outline inserted as H2 skeletons.</p>
        </div>
      )}

      {error && (
        <p className="rounded-xl bg-red-500/10 px-3 py-2.5 text-[11px] leading-relaxed text-red-600">{error}</p>
      )}

      <p className="text-[10px] leading-relaxed text-muted/70">
        Generated drafts are saved as drafts. Review before publishing — AI output should always get a human pass.
      </p>
    </aside>
  )
}
