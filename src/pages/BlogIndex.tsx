import { PageMeta } from '../lib/seo'
import { BlogGrid } from '../components/BlogCard'
import { toPublicPost, usePublishedPosts } from '../lib/blogStore'
import { SITE_URL } from '../data/blog'

export default function BlogIndex() {
  const { posts: fsPosts, loading } = usePublishedPosts()
  const posts = fsPosts.map(toPublicPost)
  return (
    <>
      <PageMeta
        title="Blog — AI, Engineering & Brand Systems Insights | Edge Agency"
        description="Practical guides from the Edge Agency team on AI agents, automation, engineering, motion and brand systems."
        path="/blog"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Edge Agency Blog',
          url: `${SITE_URL}/blog`,
          description:
            'Guides on AI agents, automation, engineering, motion and brand systems for modern businesses.',
          hasPart: posts.map((p) => ({
            '@type': 'Article',
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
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
            ) : posts.length > 0 ? (
              <BlogGrid posts={posts} />
            ) : (
              <p className="py-16 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
                No published articles yet — check back soon.
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
