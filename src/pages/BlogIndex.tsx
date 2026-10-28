import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '../lib/seo'
import { SiteLayout } from '../components/edgeagen/SiteLayout'
import { CtaBand } from '../components/edgeagen/sections'
import { Eyebrow, Reveal } from '../components/edgeagen/Brand'
import { EDGEAGEN_POSTS } from '../data/edgeagenBlog'

const categories = ['All', ...Array.from(new Set(EDGEAGEN_POSTS.map((post) => post.category)))]

export default function BlogIndex() {
  const [category, setCategory] = useState('All')
  const featured = EDGEAGEN_POSTS[0]
  const posts = EDGEAGEN_POSTS.filter((post, index) => index > 0 && (category === 'All' || post.category === category))

  return (
    <SiteLayout>
      <PageMeta
        title="Blog — edgeagen"
        description="Practical ideas on AI commerce, conversational product discovery, catalog readiness, and the future of retail."
        path="/blog"
      />
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute inset-0 ea-grid opacity-60" />
        <div className="pointer-events-none absolute -top-32 left-1/4 h-[380px] w-[700px] ea-orange-glow opacity-40" />
        <div className="ea-container relative py-16 sm:py-20">
          <Reveal>
            <Eyebrow>Blog</Eyebrow>
            <h1 className="ea-h1 mt-6 max-w-3xl text-white">Notes on the next interface for commerce.</h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/52">
              Product thinking, catalog lessons, and field notes from teams building conversational shopping experiences.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ea-section-tight">
        <div className="ea-container">
          <Reveal>
            <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0d0d0d] lg:grid-cols-[1.1fr_0.9fr]">
              <div className="overflow-hidden">
                <img src={featured.image} alt="" className="h-full min-h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-white/34">
                    <span className="text-ea-orange">{featured.category}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                  </div>
                  <h2 className="mt-4 font-ea-display text-[32px] leading-[1.06] tracking-[-0.04em] text-white sm:text-[40px]">{featured.title}</h2>
                  <p className="mt-4 text-[14px] leading-6 text-white/46">{featured.excerpt}</p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-2.5">
                    <img src={featured.author.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
                    <div>
                      <p className="text-[11px] font-semibold text-white/74">{featured.author.name}</p>
                      <p className="text-[10px] text-white/32">{featured.readTime}</p>
                    </div>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/60 transition-colors group-hover:border-white/30 group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                  category === item ? 'border-white/30 bg-white text-black' : 'border-white/10 text-white/45 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 45}>
                <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0d0d0d]">
                  <div className="aspect-[1.5] overflow-hidden">
                    <img src={post.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-[10px] uppercase tracking-[0.12em] text-white/30">
                      {post.category} · {post.date}
                    </div>
                    <h2 className="mt-3 font-ea-display text-[23px] leading-tight tracking-[-0.03em] text-white">{post.title}</h2>
                    <p className="mt-3 line-clamp-2 flex-1 text-[13px] leading-6 text-white/42">{post.excerpt}</p>
                    <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                      <img src={post.author.avatar} alt="" className="h-6 w-6 rounded-full object-cover" />
                      <span className="text-[10px] text-white/38">{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {posts.length === 0 ? (
            <p className="mt-10 text-center text-sm text-white/40">No posts in this category yet.</p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  )
}
