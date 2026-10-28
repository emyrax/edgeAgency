import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Copy, Linkedin, Twitter } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CtaBand } from '../components/edgeagen/sections'
import { Eyebrow } from '../components/edgeagen/Brand'
import { EDGEAGEN_POSTS, getEdgeagenPost, type BlogBlock } from '../data/edgeagenBlog'
import { SITE_URL } from '../data/edgeagen'
import NotFoundPage from './NotFoundPage'

function Block({ block }: { block: BlogBlock }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>
  if (block.type === 'quote') return <blockquote>{block.text}</blockquote>
  if (block.type === 'list') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  return <p>{block.text}</p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getEdgeagenPost(slug)
  const [copied, setCopied] = useState(false)

  if (!post) return <NotFoundPage />

  const shareUrl = `${SITE_URL}/blog/${post.slug}`
  const related = EDGEAGEN_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1_800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <SiteLayout>
      <PageMeta
        title={`${post.title} — edgeagen`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        ogImage={`${SITE_URL}${post.image}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          articleSection: post.category,
          author: { '@type': 'Person', name: post.author.name },
          publisher: { '@type': 'Organization', name: 'edgeagen', url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        }}
      />

      <article>
        <header className="border-b border-white/[0.07]">
          <div className="ea-container max-w-4xl py-14 sm:py-20">
            <Link to="/blog" className="inline-flex items-center gap-2 text-[11px] font-semibold text-white/38 transition-colors hover:text-white">
              <ArrowLeft size={13} />
              Back to blog
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-white/34">
              <span className="text-ea-orange">{post.category}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="ea-h1 mt-5 text-white">{post.title}</h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/50">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-3">
                <img src={post.author.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-[12px] font-semibold text-white">{post.author.name}</p>
                  <p className="text-[10px] text-white/34">{post.author.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/45 transition-colors hover:border-white/25 hover:text-white"
                  aria-label="Share on X"
                >
                  <Twitter size={14} />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/45 transition-colors hover:border-white/25 hover:text-white"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin size={14} />
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/45 transition-colors hover:border-white/25 hover:text-white"
                  aria-label="Copy link"
                >
                  {copied ? <Check size={14} className="text-ea-lime" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="ea-container max-w-4xl py-10 sm:py-14">
          <div className="overflow-hidden rounded-[24px] border border-white/[0.09]">
            <img src={post.image} alt="" className="aspect-[1.9] w-full object-cover" />
          </div>
          <div className="ea-prose mt-10 max-w-2xl">
            {post.body.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-white/[0.09] bg-white/[0.025] p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <img src={post.author.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-[13px] font-semibold text-white">{post.author.name}</p>
                <p className="text-[11px] text-white/36">{post.author.role}</p>
              </div>
            </div>
            <Link to="/book-a-demo" className="ea-button ea-button-ghost">
              Talk to the team
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </article>

      <section className="ea-section border-t border-white/[0.07] bg-[#080808]">
        <div className="ea-container">
          <div className="flex items-end justify-between">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 className="ea-h3 mt-4 text-white">Related ideas</h2>
            </div>
            <Link to="/blog" className="hidden items-center gap-2 text-[12px] font-semibold text-white/50 transition-colors hover:text-white sm:inline-flex">
              All posts
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/blog/${item.slug}`} className="group overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0d0d0d]">
                <img src={item.image} alt="" className="aspect-[1.6] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-white/30">{item.category}</p>
                  <h3 className="mt-2 font-ea-display text-[21px] leading-tight tracking-[-0.03em] text-white">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  )
}
