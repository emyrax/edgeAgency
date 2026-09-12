import { writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BLOG_POSTS } from '../src/data/blog.ts'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://edgeagen.xyz'
const PUB = path.join(root, 'public')
mkdirSync(PUB, { recursive: true })

const today = new Date().toISOString().slice(0, 10)

const posts = [...BLOG_POSTS].sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))

const robots = `# robots.txt — Edge Agency (${SITE})

User-agent: *
Allow: /

# Explicit AI Crawlers Permitted
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE}/blog</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
${posts
  .map(
    (p) => `  <url>
    <loc>${SITE}/blog/${p.slug}</loc>
    <lastmod>${p.updatedAt ?? p.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
  )
  .join('\n')
}
</urlset>
`

const blogSection = posts.length
  ? `
## Blog

Practical guides from the Edge Agency team:

${posts
  .map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.excerpt}`)
  .join('\n')}
`
  : ''

const llms = `# Edge Agency

> Edge Agency is a high-performance digital agency specializing in modern web portal engineering, interactive 3D web applications, motion graphics, and strategic brand identity systems.

## Core Capabilities & Services
- **Web Portal & Software Engineering**: Production-ready web applications, electoral portals, and serverless architectures built with React, TypeScript, and cloud services.
- **Interactive Web & Motion**: Dynamic 3D UI, particle systems, web animation, and high-converting video storyboard assets.
- **Brand Identity & Creative Strategy**: Visual positioning, vector logos, media production, and digital campaign design.

## Key Resources
- [Homepage](${SITE}/): Main portfolio and service summary.
- [Services](${SITE}/#services): Comprehensive breakdown of engineering and design solutions.
- [Contact](${SITE}/#contact): Inquiries and project discovery.
- [Blog](${SITE}/blog): Guides on engineering, interactive web, and brand systems.
${blogSection}
`

writeFileSync(path.join(PUB, 'robots.txt'), robots)
writeFileSync(path.join(PUB, 'sitemap.xml'), sitemap)
writeFileSync(path.join(PUB, 'llms.txt'), llms)

console.log(`Generate discovery files @ ${SITE} — ${posts.length} blog posts`)