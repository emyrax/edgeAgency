import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BLOG_POSTS, formatDate, type BlogPost } from '../data/blog'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="glass group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-frost/25 sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-frost/15 bg-primary/5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-frost"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mt-4 text-xl font-bold leading-snug text-ink transition-colors group-hover:text-frost">
        {post.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>

      <div className="mt-6 flex items-center justify-between border-t border-frost/10 pt-4">
        <div>
          <p className="text-xs font-semibold text-ink">{post.author}</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted/80">
            {formatDate(post.publishedAt)} · {post.readingTime}
          </p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy text-white transition-transform duration-300 group-hover:scale-110">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  )
}

export function BlogGrid({ posts }: { posts?: BlogPost[] }) {
  const list = posts && posts.length > 0 ? posts : BLOG_POSTS
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((post) => (
        <BlogCard key={post.slug} post={post} />
      ))}
    </div>
  )
}
