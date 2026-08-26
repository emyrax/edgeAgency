import { useEffect, useState } from 'react'
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore'
import { getFirebase } from './firebase'

export type HeroMedia = {
  mediaType: 'video' | 'youtube' | 'image'
  mediaUrl: string
  updatedAt?: { seconds: number } | null
  updatedBy?: string
}

const DEFAULT_HERO_MEDIA: Partial<HeroMedia> = {}

export function useHeroSettings() {
  const [hero, setHero] = useState<HeroMedia | null>(null)
  const configured = getFirebase().db !== null

  useEffect(() => {
    const { db } = getFirebase()
    if (!db) return
    const unsub = onSnapshot(
      doc(db, 'settings', 'hero'),
      (snap) => {
        if (snap.exists()) setHero(snap.data() as HeroMedia)
        else setHero(null)
      },
      () => setHero(null),
    )
    return unsub
  }, [])

  return { hero, configured }
}

export async function saveHeroSettings(media: Omit<HeroMedia, 'updatedAt'>, updatedBy: string): Promise<void> {
  const { db } = getFirebase()
  if (!db) throw new Error('Firebase is not configured.')
  await setDoc(doc(db, 'settings', 'hero'), { ...media, updatedBy, updatedAt: serverTimestamp() })
}

export function youTubeEmbedUrl(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/,
  ]
  for (const re of patterns) {
    const m = url.match(re)
    if (m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`
  }
  return null
}

export { DEFAULT_HERO_MEDIA }
