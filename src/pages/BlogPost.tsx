import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { ArticleMeta } from '../lib/seo'
import { formatDate, type BlogPost } from '../data/blog'
import { getPublishedPostBySlug, getRelatedPosts, toPublicPost } from '../lib/blogStore'
import NewsletterPopup from '../components/NewsletterPopup'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [fsPost, setFsPost] = useState<BlogPost | null | 'loading'>('loading')
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    if (!slug) return
    let cancelled = false
    void getRelatedPosts(slug, 3).then((posts) => {
      if (!cancelled) setRelatedPosts(posts)
    })
    return () => {
      cancelled = true
    }
  }, [slug])

  useEffect(() => {
    let cancelled = false
    setFsPost('loading')
    void (async () => {
      try {
        const found = slug ? await getPublishedPostBySlug(slug) : null
        if (!cancelled) {
          if (found && found.slug) setFsPost(toPublicPost(found))
          else setFsPost(null)
        }
      } catch {
        if (!cancelled) setFsPost(null)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [slug])

  // Firestore is the only source of truth for article content.
  const post: BlogPost | undefined = fsPost === 'loading' ? undefined : fsPost ?? undefined

  if (!post) {
    return (
      <main className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">404</p>
        <h1 className="mt-4 text-3xl font-extrabold uppercase text-ink sm:text-4xl">Article not found</h1>
        <p className="mt-4 max-w-md text-muted">
          The article you're looking for doesn't exist — but there's plenty more to read.
        </p>
        <Link
          to="/blog"
          className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04]"
        >
          Back to the blog <ArrowLeft size={15} />
        </Link>
      </main>
    )
  }

  return (
    <>
      <ArticleMeta
        title={post.title}
        description={post.excerpt}
        slug={post.slug}
        author={post.author}
        authorRole={post.authorRole}
        publishedAt={post.publishedAt}
        updatedAt={post.updatedAt}
        tags={post.tags}
      />

      <main className="relative min-h-screen pt-28 sm:pt-32">
        <NewsletterPopup />
        <article className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-muted transition-colors hover:text-frost"
          >
            <ArrowLeft size={14} /> All articles
          </Link>

          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-frost/15 bg-primary/5 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-frost"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-ink sm:text-[2.75rem] sm:leading-[1.15]">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center justify-between border-b border-frost/10 pb-6">
            <div>
              <p className="text-sm font-semibold text-ink">{post.author}</p>
              <p className="text-xs text-muted">{post.authorRole}</p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted/80">
              {formatDate(post.publishedAt)} · {post.readingTime}
            </p>
          </div>

          <div
            className="blog-prose mt-10 leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-frost [&_a]:underline [&_a]:decoration-frost/40 [&_a]:underline-offset-4 [&_a:hover]:decoration-frost [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-bold [&_h3]:text-ink [&_li]:mb-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-6 [&_p]:my-4 [&_p:first-of-type]:mt-0 [&_p:first-of-type]:text-base [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="glass mt-16 rounded-3xl p-7 text-center sm:p-9">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Want this mapped to your business?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              A free 30-minute discovery call is the fastest way to see where AI creates real value in
              your workflows.
            </p>
            <a
              href="/#demo"
              className="btn-glow mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-navy px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04]"
            >
              Book a discovery call <ArrowUpRight size={15} />
            </a>
          </div>

          <section className="mt-16">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-frost">
              Keep reading
            </h2>
            <div className="mt-6 grid gap-4">
              {relatedPosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-frost/10 bg-white/50 p-5 transition-all duration-300 hover:border-frost/25 hover:bg-white/70"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink group-hover:text-frost">{p.title}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted/80">
                      {formatDate(p.publishedAt)} · {p.readingTime}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-frost"
                  />
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </>
  )
}
