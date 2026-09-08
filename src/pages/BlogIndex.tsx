import { useMemo } from 'react'
import { PageMeta } from '../lib/seo'
import { BLOG_POSTS, type BlogPost } from '../data/blog'
import { BlogGrid } from '../components/BlogCard'
import { toPublicPost, usePublishedPosts } from '../lib/blogStore'

export default function BlogIndex() {
  const { posts: fsPosts, loading } = usePublishedPosts()
  const posts = useMemo<BlogPost[]>(() => {
    const dbPosts = fsPosts.map(toPublicPost)
    const dbSlugs = new Set(dbPosts.map((p) => p.slug))
    return [...dbPosts, ...BLOG_POSTS.filter((p) => !dbSlugs.has(p.slug))]
  }, [fsPosts])
  return (
    <>
      <PageMeta
        title="Blog — AI Agents, Automation & Consulting Insights | The Edge Agent"
        description="Practical guides and field notes on AI agents, AI automation, AI marketing and AI consulting — from The Edge Agent, the AI-native agency."
        path="/blog"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'The Edge Agent Blog',
          url: 'https://theedgeagent.com/blog',
          description:
            'Insights on AI agents, automation, marketing and consulting for businesses adopting AI.',
          hasPart: posts.map((p) => ({
            '@type': 'Article',
            headline: p.title,
            url: `https://theedgeagent.com/blog/${p.slug}`,
            datePublished: p.publishedAt,
          })),
        }}
      />

      <main className="relative min-h-screen pt-28 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
          <header className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
              Insights · Field notes
            </span>
            <h1 className="mt-4 text-4xl font-extrabold uppercase leading-tight text-ink sm:text-5xl">
              The Edge <span className="text-frost text-glow">Blog</span>
            </h1>
            <p className="mt-5 leading-relaxed text-muted">
              Practical thinking on AI agents, automation, marketing and what it actually takes to
              run an AI-native business.
            </p>
          </header>

          <div className="mt-14">
            {loading ? (
              <p className="py-16 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Loading articles…</p>
            ) : (
              <BlogGrid posts={posts} />
            )}
          </div>
        </div>
      </main>
    </>
  )
}
