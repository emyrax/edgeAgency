import { useEffect, useState } from 'react'
import { doc, onSnapshot, setDoc, serverTimestamp, Timestamp } from 'firebase/firestore'
import { getFirebase } from './firebase'
import { generateDraft, generateExcerpt, generateMetaTags } from './aiContent'
import { estimateReadingTime, savePost } from './blogStore'

export const DEFAULT_NICHES = ['AI agents', 'AI automation', 'AI consulting', 'AI marketing']

export type AutoPostConfig = {
  enabled: boolean
  intervalHours: number
  niches: string[]
  wordCount: number
  lastRunAt: Date | null
  lastGeneratedTitle?: string
  lastGeneratedSlug?: string
}

const DEFAULTS: AutoPostConfig = {
  enabled: false,
  intervalHours: 24,
  niches: DEFAULT_NICHES,
  wordCount: 900,
  lastRunAt: null,
}

function mapConfig(data: Record<string, unknown> | undefined): AutoPostConfig {
  if (!data) return { ...DEFAULTS }
  return {
    enabled: data.enabled === true,
    intervalHours: Number(data.intervalHours) || DEFAULTS.intervalHours,
    niches: Array.isArray(data.niches) && data.niches.length ? data.niches.map(String) : [...DEFAULT_NICHES],
    wordCount: Number(data.wordCount) || DEFAULTS.wordCount,
    lastRunAt:
      data.lastRunAt instanceof Timestamp
        ? data.lastRunAt.toDate()
        : typeof data.lastRunAt === 'string'
          ? new Date(data.lastRunAt)
          : null,
    lastGeneratedTitle: data.lastGeneratedTitle as string | undefined,
    lastGeneratedSlug: data.lastGeneratedSlug as string | undefined,
  }
}

export function useAutoPostConfig(): AutoPostConfig | null {
  const [cfg, setCfg] = useState<AutoPostConfig | null>(null)
  useEffect(() => {
    const { db } = getFirebase()
    if (!db) return
    const unsub = onSnapshot(
      doc(db, 'settings', 'autoPost'),
      (snap) => setCfg(mapConfig(snap.exists() ? (snap.data() as Record<string, unknown>) : undefined)),
      () => setCfg(null),
    )
    return unsub
  }, [])
  return cfg
}

export async function saveAutoPostConfig(cfg: Partial<AutoPostConfig>): Promise<void> {
  const { db } = getFirebase()
  if (!db) throw new Error('Firebase is not configured.')
  await setDoc(doc(db, 'settings', 'autoPost'), cfg, { merge: true })
}

/** Generates one trend-driven draft article and saves it to Firestore. Returns slug + title. */
export async function runAutoPostOnce(niches: string[], wordCount: number): Promise<{ title: string; slug: string }> {
  const { getTrendingTopics } = await import('./aiContent')
  const topics = await getTrendingTopics(niches)
  if (!topics.length) throw new Error('No trending topics returned — try again.')
  const topic = topics[0]
  const html = await generateDraft(topic.headline, undefined, wordCount)
  const meta = await generateMetaTags(topic.headline, html).catch(() => ({
    metaTitle: topic.headline.slice(0, 60),
    metaDescription: topic.summary.slice(0, 158),
    tags: niches.slice(0, 3),
  }))
  const excerpt = meta.metaDescription || topic.summary
  const slugBase = topic.headline
    .toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 80)
  const slug = `${slugBase}-${Date.now().toString(36)}`
  await savePost({
    slug,
    title: topic.headline,
    excerpt,
    content: html,
    author: 'EDGE AI Writer',
    authorRole: 'AI-Native Agency',
    tags: meta.tags.length ? meta.tags : niches.slice(0, 3),
    status: 'draft',
    publishedAt: null,
    scheduledAt: null,
    readingTime: estimateReadingTime(html),
    seo: {
      metaTitle: meta.metaTitle,
      metaDescription: meta.metaDescription,
      focusKeyword: '',
      ogImage: '',
    },
    aiGenerated: true,
  })
  await saveAutoPostConfig({
    lastRunAt: serverTimestamp() as unknown as Date,
    lastGeneratedTitle: topic.headline,
    lastGeneratedSlug: slug,
  })
  return { title: topic.headline, slug }
}

/**
 * Client-side cron: when the admin dashboard is open and the schedule is due,
 * generate a fresh AI draft. Runs at most once per due-window per browser.
 */
export function useAutoPostRunner(config: AutoPostConfig | null, isAdminActive: boolean): { running: boolean; lastError: string; justGenerated: string | null } {
  const [running, setRunning] = useState(false)
  const [lastError, setLastError] = useState('')
  const [justGenerated, setJustGenerated] = useState<string | null>(null)

  useEffect(() => {
    if (!config?.enabled || !isAdminActive || running) return
    let cancelled = false

    const maybeRun = async () => {
      const last = config.lastRunAt
      const due = !last || Date.now() - last.getTime() >= config.intervalHours * 3600_000
      if (!due) return
      // session guard so multiple tabs don't stampede
      const guardKey = `autopost-lock-${new Date().toISOString().slice(0, 13)}`
      if (sessionStorage.getItem(guardKey)) return
      sessionStorage.setItem(guardKey, '1')
      setRunning(true)
      setLastError('')
      try {
        const result = await runAutoPostOnce(config.niches, config.wordCount)
        if (!cancelled) setJustGenerated(result.title)
      } catch (err) {
        if (!cancelled) setLastError((err as Error).message)
        sessionStorage.removeItem(guardKey)
      } finally {
        if (!cancelled) setRunning(false)
      }
    }

    void maybeRun()
    const timer = setInterval(() => void maybeRun(), 5 * 60_000)
    return () => {
      cancelled = true
      clearInterval(timer)
    }
  }, [config?.enabled, config?.intervalHours, config?.lastRunAt, isAdminActive, running])

  return { running, lastError, justGenerated }
}
