import { useEffect, useState } from 'react'
import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  where,
  setDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
  DocumentData,
} from 'firebase/firestore'
import { getFirebase } from './firebase'
import { BLOG_POSTS, type BlogPost } from '../data/blog'

export type PostStatus = 'draft' | 'published' | 'scheduled'

export type PostSeo = {
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
  focusKeyword?: string
}

export type AdminBlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  authorRole: string
  tags: string[]
  status: PostStatus
  publishedAt: Date | null
  scheduledAt: Date | null
  readingTime: string
  seo: PostSeo
  aiGenerated: boolean
  createdAt: Date | null
  updatedAt: Date | null
}

function tsToDate(v: unknown): Date | null {
  if (!v) return null
  if (v instanceof Timestamp) return v.toDate()
  if (typeof v === 'object') {
    if (typeof (v as any).toDate === 'function') {
      return (v as any).toDate()
    }
    if ('seconds' in v && typeof (v as any).seconds === 'number') {
      return new Date((v as any).seconds * 1000)
    }
  }
  if (typeof v === 'string') {
    const d = new Date(v)
    return Number.isNaN(d.getTime()) ? null : d
  }
  return null
}

function mapPost(id: string, data: DocumentData): AdminBlogPost {
  return {
    id,
    slug: data.slug ?? '',
    title: data.title ?? '',
    excerpt: data.excerpt ?? '',
    content: data.content ?? '',
    author: data.author ?? 'The Edge Agent Team',
    authorRole: data.authorRole ?? 'AI-Native Agency',
    tags: Array.isArray(data.tags) ? data.tags : [],
    status: (data.status as PostStatus) ?? 'draft',
    publishedAt: tsToDate(data.publishedAt),
    scheduledAt: tsToDate(data.scheduledAt),
    readingTime: data.readingTime ?? '',
    seo: (data.seo as PostSeo) ?? {},
    aiGenerated: data.aiGenerated === true,
    createdAt: tsToDate(data.createdAt),
    updatedAt: tsToDate(data.updatedAt),
  }
}

export function estimateReadingTime(html: string): string {
  const text = html.replace(/<[^>]*>/g, ' ')
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min read`
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

/** Convert a Firestore post to the public BlogPost shape used by blog pages. */
export function toPublicPost(p: AdminBlogPost): BlogPost {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    author: p.author,
    authorRole: p.authorRole,
    publishedAt: (p.publishedAt ?? new Date()).toISOString().slice(0, 10),
    readingTime: p.readingTime,
    tags: p.tags,
    content: p.content,
  }
}

export type SavePostInput = Omit<AdminBlogPost, 'id' | 'createdAt' | 'updatedAt'>

export async function savePost(input: SavePostInput, id?: string): Promise<string> {
  const { db } = getFirebase()
  if (!db) throw new Error('Firebase is not configured.')
  const postId = id ?? doc(collection(db, '_')).id
  const payload = {
    ...input,
    publishedAt:
      input.status === 'published' && !input.publishedAt
        ? serverTimestamp()
        : input.publishedAt instanceof Date
          ? Timestamp.fromDate(input.publishedAt)
          : input.publishedAt,
    scheduledAt:
      input.scheduledAt instanceof Date ? Timestamp.fromDate(input.scheduledAt) : input.scheduledAt,
    updatedAt: serverTimestamp(),
  }
  const writePromise = setDoc(doc(db, 'blogPosts', postId), payload, { merge: true })
  const timeoutPromise = new Promise<void>((_, reject) =>
    setTimeout(() => reject(new Error('Database write timed out. Check your network or Firebase configuration.')), 8000)
  )
  await Promise.race([writePromise, timeoutPromise])
  return postId
}

export async function deletePost(id: string): Promise<void> {
  const { db } = getFirebase()
  if (!db) throw new Error('Firebase is not configured.')
  await deleteDoc(doc(db, 'blogPosts', id))
}

export async function publishScheduledPosts(): Promise<number> {
  const { db } = getFirebase()
  if (!db) return 0
  const snap = await getDocs(collection(db, 'blogPosts'))
  const now = new Date()
  let count = 0
  for (const d of snap.docs) {
    const p = d.data()
    if (p.status === 'scheduled' && p.scheduledAt instanceof Timestamp && p.scheduledAt.toDate() <= now) {
      await updateDocFields(d.id, { status: 'published', publishedAt: p.scheduledAt })
      count += 1
    }
  }
  return count
}

async function updateDocFields(id: string, fields: Record<string, unknown>): Promise<void> {
  const { db } = getFirebase()
  if (!db) return
  await setDoc(doc(db, 'blogPosts', id), fields, { merge: true })
}

/** Real-time list of all posts (admins only). */
export function useAllPosts() {
  const [posts, setPosts] = useState<AdminBlogPost[]>([])
  const { db } = getFirebase()
  useEffect(() => {
    if (!db) return
    const unsub = onSnapshot(
      query(collection(db, 'blogPosts'), orderBy('updatedAt', 'desc')),
      (snap) => setPosts(snap.docs.map((d) => mapPost(d.id, d.data()))),
      () => setPosts([]),
    )
    return unsub
  }, [db])
  return posts
}

/** Real-time published posts for the public blog. Firestore is the only source of truth. */
export function usePublishedPosts(): { posts: AdminBlogPost[]; loading: boolean } {
  const [posts, setPosts] = useState<AdminBlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const { db } = getFirebase()
  useEffect(() => {
    if (!db) {
      setLoading(false)
      return
    }
    const unsub = onSnapshot(
      query(
        collection(db, 'blogPosts'),
        where('status', '==', 'published'),
      ),
      (snap) => {
        const mapped = snap.docs
          .map((d) => mapPost(d.id, d.data()))
          .sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0))
        setPosts(mapped)
        setLoading(false)
      },
      () => {
        setLoading(false)
      },
    )
    return unsub
  }, [db])
  return { posts, loading }
}

export async function getPublishedPostBySlug(slug: string): Promise<AdminBlogPost | null> {
  const { db } = getFirebase()
  if (!db) return null
  const snap = await getDocs(query(collection(db, 'blogPosts'), where('slug', '==', slug)))
  const match = snap.docs.find((d) => d.data().status === 'published')
  return match ? mapPost(match.id, match.data()) : null
}

/** Recent published posts minus `slug`, for the "keep reading" section. */
export async function getRelatedPosts(slug: string, limit = 3): Promise<BlogPost[]> {
  const { db } = getFirebase()
  if (!db) return []
  const snap = await getDocs(query(collection(db, 'blogPosts'), where('status', '==', 'published')))
  return snap.docs
    .map((d) => mapPost(d.id, d.data()))
    .filter((p) => p.slug !== slug)
    .sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0))
    .slice(0, limit)
    .map(toPublicPost)
}

/** One-time migration of static seed posts into Firestore. */
export async function seedStaticPosts(): Promise<number> {
  const { db } = getFirebase()
  if (!db) throw new Error('Firebase is not configured.')
  const existing = await getDocs(collection(db, 'blogPosts'))
  if (!existing.empty) return 0
  let n = 0
  for (const p of BLOG_POSTS) {
    await setDoc(doc(db, 'blogPosts', `seed-${p.slug}`), {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      author: p.author,
      authorRole: p.authorRole,
      tags: p.tags,
      status: 'published',
      publishedAt: Timestamp.fromDate(new Date(`${p.publishedAt}T00:00:00`)),
      scheduledAt: p.updatedAt ? Timestamp.fromDate(new Date(`${p.updatedAt}T00:00:00`)) : null,
      readingTime: p.readingTime,
      seo: { metaTitle: p.title, metaDescription: p.excerpt },
      aiGenerated: false,
      createdAt: Timestamp.fromDate(new Date()),
      updatedAt: Timestamp.fromDate(new Date()),
    })
    n += 1
  }
  return n
}
