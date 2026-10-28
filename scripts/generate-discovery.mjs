import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { EDGEAGEN_POSTS } from '../src/data/edgeagenBlog.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = process.env.VITE_SITE_URL ?? 'https://edgeagen.xyz'
const PUB = path.join(root, 'public')
mkdirSync(PUB, { recursive: true })

const today = new Date().toISOString().slice(0, 10)

const pages = [
  { path: '/', priority: '1.0', freq: 'weekly' },
  { path: '/platform', priority: '0.9', freq: 'monthly' },
  { path: '/feature', priority: '0.9', freq: 'monthly' },
  { path: '/enterprise', priority: '0.8', freq: 'monthly' },
  { path: '/integration', priority: '0.8', freq: 'monthly' },
  { path: '/pricing', priority: '0.9', freq: 'monthly' },
  { path: '/about', priority: '0.7', freq: 'monthly' },
  { path: '/contact-us', priority: '0.7', freq: 'yearly' },
  { path: '/book-a-demo', priority: '0.8', freq: 'monthly' },
  { path: '/faqs', priority: '0.7', freq: 'monthly' },
  { path: '/legal', priority: '0.3', freq: 'yearly' },
  { path: '/blog', priority: '0.9', freq: 'weekly' },
  { path: '/community/valino-comdies', priority: '0.8', freq: 'monthly' },
]

const postDate = (value) => {
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? today : parsed.toISOString().slice(0, 10)
}

const robots = `# robots.txt — edgeagen (${SITE})

User-agent: *
Allow: /
Disallow: /admin

User-agent: GPTBot
Allow: /
Disallow: /admin

User-agent: OAI-SearchBot
Allow: /
Disallow: /admin

User-agent: ChatGPT-User
Allow: /
Disallow: /admin

User-agent: PerplexityBot
Allow: /
Disallow: /admin

User-agent: ClaudeBot
Allow: /
Disallow: /admin

User-agent: Google-Extended
Allow: /
Disallow: /admin

User-agent: Googlebot
Allow: /
Disallow: /admin

Sitemap: ${SITE}/sitemap.xml
`

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${SITE}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.freq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
${EDGEAGEN_POSTS.map(
  (post) => `  <url>
    <loc>${SITE}/blog/${post.slug}</loc>
    <lastmod>${postDate(post.date)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
).join('\n')}
</urlset>
`

const llms = `# edgeagen

> edgeagen is AI commerce infrastructure. It helps ecommerce brands deploy shopping agents that understand shopper intent, answer product questions, and guide customers to the right purchase.

## Product
- [Platform](${SITE}/platform): The retrieval, policy, and conversation layer behind the AI shopping experience.
- [Features](${SITE}/feature): Product guidance, conversation analytics, testing, and deployment tools.
- [Enterprise](${SITE}/enterprise): Governance, security, and rollout for multi-brand commerce teams.
- [Integrations](${SITE}/integration): Commerce, communication, analytics, and automation connections.
- [Pricing](${SITE}/pricing): Starter, Growth, and Enterprise plans with AI credits.

## Company
- [About](${SITE}/about): The team and principles behind edgeagen.
- [Contact](${SITE}/contact-us): Sales, partnerships, and support.
- [Book a demo](${SITE}/book-a-demo): A 30-minute working session on your catalog.
- [FAQs](${SITE}/faqs): Catalog, deployment, pricing, and support questions.

## Blog
${EDGEAGEN_POSTS.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.excerpt}`).join('\n')}
`

writeFileSync(path.join(PUB, 'robots.txt'), robots)
writeFileSync(path.join(PUB, 'sitemap.xml'), sitemap)
writeFileSync(path.join(PUB, 'llms.txt'), llms)

console.log(`Generated discovery files for ${SITE} — ${pages.length} pages, ${EDGEAGEN_POSTS.length} posts`)
