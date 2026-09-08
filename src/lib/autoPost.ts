import { useEffect, useState } from 'react'
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  type FieldValue,
} from 'firebase/firestore'
import { getFirebase } from './firebase'
import { generateDraft, generateExcerpt, generateMetaTags } from './aiContent'
import { estimateReadingTime, savePost } from './blogStore'

export const DEFAULT_NICHES = ['AI agents', 'AI automation', 'AI consulting', 'AI marketing']

export type AutoPostPostInfo = { title: string; slug: string; at: Date | null }

export type AutoPostConfig = {
  enabled: boolean
  intervalHours: number
  niches: string[]
  wordCount: number
  lastRunAt: Date | null
  lastGeneratedTitle?: string
  lastGeneratedSlug?: string
  lastError?: string
  lastErrorAt?: Date | null
  lastPosts: AutoPostPostInfo[]
}

/** Patch accepted by saveAutoPostConfig — allows Firestore server field sentinels. */
export type AutoPostConfigPatch = Partial<Omit<AutoPostConfig, 'lastRunAt' | 'lastErrorAt'>> & {
  lastRunAt?: Date | FieldValue | null
  lastErrorAt?: Date | FieldValue | null
}

const DEFAULTS: AutoPostConfig = {
  enabled: false,
  intervalHours: 24,
  niches: DEFAULT_NICHES,
  wordCount: 900,
  lastRunAt: null,
  lastPosts: [],
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate()
  if (typeof value === 'string') return new Date(value)
  return null
}

function mapConfig(data: Record<string, unknown> | undefined): AutoPostConfig {
  if (!data) return { ...DEFAULTS }
  return {
    enabled: data.enabled === true,
    intervalHours: Number(data.intervalHours) || DEFAULTS.intervalHours,
    niches: Array.isArray(data.niches) && data.niches.length ? data.niches.map(String) : [...DEFAULT_NICHES],
    wordCount: Number(data.wordCount) || DEFAULTS.wordCount,
    lastRunAt: toDate(data.lastRunAt),
    lastGeneratedTitle: data.lastGeneratedTitle as string | undefined,
    lastGeneratedSlug: data.lastGeneratedSlug as string | undefined,
    lastError: typeof data.lastError === 'string' ? data.lastError : undefined,
    lastErrorAt: toDate(data.lastErrorAt),
    lastPosts: Array.isArray(data.lastPosts)
      ? data.lastPosts
          .map((p): AutoPostPostInfo | null => {
            if (!p || typeof p !== 'object') return null
            const rec = p as Record<string, unknown>
            const title = typeof rec.title === 'string' ? rec.title : ''
            const slug = typeof rec.slug === 'string' ? rec.slug : ''
            if (!title || !slug) return null
            return { title, slug, at: toDate(rec.at) }
          })
          .filter((p): p is AutoPostPostInfo => p !== null)
      : [],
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

async function readAutoPostConfig(): Promise<AutoPostConfig | null> {
  const { db } = getFirebase()
  if (!db) return null
  const snap = await getDoc(doc(db, 'settings', 'autoPost'))
  return snap.exists() ? mapConfig(snap.data() as Record<string, unknown>) : null
}

export async function saveAutoPostConfig(cfg: AutoPostConfigPatch): Promise<void> {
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

  const current = await readAutoPostConfig()
  const run = { title: topic.headline, slug, at: new Date() }
  await saveAutoPostConfig({
    lastRunAt: serverTimestamp(),
    lastGeneratedTitle: topic.headline,
    lastGeneratedSlug: slug,
    lastError: '',
    lastErrorAt: null,
    lastPosts: [run, ...(current?.lastPosts ?? [])].slice(0, 5),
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
        const msg = (err as Error).message || 'Unknown autopilot error'
        if (!cancelled) setLastError(msg)
        sessionStorage.removeItem(guardKey)
        // persist so the error is visible beyond this browser session
        void saveAutoPostConfig({ lastError: msg, lastErrorAt: serverTimestamp() }).catch(() => {})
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