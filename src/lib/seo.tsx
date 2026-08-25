import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '../data/blog'

type PageMetaProps = {
  title: string
  description: string
  path: string
  ogImage?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function PageMeta({ title, description, path, ogImage, jsonLd }: PageMetaProps) {
  const canonical = `${SITE_URL}${path}`
  const image = ogImage ?? `${SITE_URL}/og-default.png`
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="The Edge Agent" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  )
}

type ArticleMetaProps = {
  title: string
  description: string
  slug: string
  author: string
  authorRole: string
  publishedAt: string
  updatedAt?: string
  tags: string[]
}

export function ArticleMeta({ title, description, slug, author, authorRole, publishedAt, updatedAt, tags }: ArticleMetaProps) {
  return (
    <PageMeta
      title={`${title} — The Edge Agent`}
      description={description}
      path={`/blog/${slug}`}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        articleSection: tags.join(', '),
        datePublished: publishedAt,
        dateModified: updatedAt ?? publishedAt,
        inLanguage: 'en',
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${slug}` },
        author: { '@type': 'Organization', name: author, description: authorRole, url: SITE_URL },
        publisher: {
          '@type': 'Organization',
          name: 'The Edge Agent',
          url: SITE_URL,
          logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
        },
      }}
    />
  )
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'The Edge Agent',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: ['https://x.com/edge_agen', 'https://www.linkedin.com/company/edge_agen/'],
    description:
      'AI-native agency taking businesses from experimenting with AI to operating with it: AI consulting, agents, automation, marketing and custom development.',
    email: 'hello@theedgeagent.com',
    knowsAbout: [
      'AI Consulting',
      'AI Agents',
      'AI Automation',
      'AI Marketing',
      'Custom AI Development',
    ],
  }
}
