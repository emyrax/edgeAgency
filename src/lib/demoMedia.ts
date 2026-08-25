import { useEffect, useState } from 'react'
import { doc, getDoc, onSnapshot } from 'firebase/firestore'
import { getFirebase, isFirebaseConfigured } from './firebase'
import concept from '../assets/concept.mp4'

export const DEMO_SETTINGS_PATH = 'settings/heroDemo'

export type DemoMedia = {
  videoUrl?: string
  posterUrl?: string
  title?: string
}

export function demoMediaFromDoc(data: Record<string, unknown> | undefined): DemoMedia | null {
  if (!data || typeof data !== 'object') return null
  const out: DemoMedia = {}
  if (typeof data.videoUrl === 'string' && data.videoUrl.trim()) out.videoUrl = data.videoUrl.trim()
  if (typeof data.posterUrl === 'string' && data.posterUrl.trim()) out.posterUrl = data.posterUrl.trim()
  if (typeof data.title === 'string' && data.title.trim()) out.title = data.title.trim()
  return Object.keys(out).length ? out : null
}

/** Live demo-media config from Firestore; falls back to bundled concept film. */
export function useDemoMedia(): { media: Required<DemoMedia>; configured: boolean; loading: boolean } {
  const [remote, setRemote] = useState<DemoMedia | null>(null)
  const [loading, setLoading] = useState(isFirebaseConfigured())

  useEffect(() => {
    if (!isFirebaseConfigured()) return
    const { db } = getFirebase()
    const unsub = onSnapshot(
      doc(db!, DEMO_SETTINGS_PATH),
      (snap) => {
        setRemote(demoMediaFromDoc(snap.data() as Record<string, unknown>))
        setLoading(false)
      },
      () => {
        getDoc(doc(db!, DEMO_SETTINGS_PATH))
          .then((snap) => setRemote(demoMediaFromDoc(snap.data() as Record<string, unknown>)))
          .catch(() => {})
          .finally(() => setLoading(false))
      },
    )
    return unsub
  }, [])

  return {
    media: {
      videoUrl: remote?.videoUrl ?? concept,
      posterUrl: remote?.posterUrl ?? '',
      title: remote?.title ?? 'Concept film',
    },
    configured: Boolean(remote?.videoUrl),
    loading,
  }
}

/** Detects YouTube links and returns an embeddable URL, or null for regular video files. */
export function youtubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0]
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v')
        return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null
      }
      const shorts = parsed.pathname.match(/^\/shorts\/([\w-]+)/)
      if (shorts) return `https://www.youtube.com/embed/${shorts[1]}?autoplay=1&rel=0`
      const embed = parsed.pathname.match(/^\/embed\/([\w-]+)/)
      if (embed) return `https://www.youtube.com/embed/${embed[1]}?autoplay=1&rel=0`
    }
  } catch {
    /* not a valid absolute URL — treat as relative/local asset */
  }
  return null
}
