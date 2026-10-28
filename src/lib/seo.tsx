import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '../data/edgeagen'

const OG_IMAGE = `${SITE_URL}/og-image.png`

type PageMetaProps = {
  title: string
  description: string
  path: string
  ogImage?: string
  ogType?: string
  siteName?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function PageMeta({
  title,
  description,
  path,
  ogImage,
  ogType = 'website',
  siteName = 'edgeagen',
  jsonLd,
}: PageMetaProps) {
  const canonical = `${SITE_URL}${path}`
  const image = ogImage ?? OG_IMAGE
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {blocks.map((block, index) => (
        <script key={index} type="application/ld+json">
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
      title={`${title} — edgeagen`}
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
          name: 'edgeagen',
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
    name: 'edgeagen',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: 'AI commerce infrastructure for conversational product discovery and shopping agents.',
    knowsAbout: ['AI Commerce', 'Product Discovery', 'AI Shopping Agents', 'Ecommerce Automation'],
  }
}

export function softwareApplicationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'edgeagen',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'AI shopping agents that understand intent and guide customers to the right products.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
      description: 'Start free with 200 AI credits.',
    },
    provider: { '@type': 'Organization', name: 'edgeagen', url: SITE_URL },
  }
}

export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'edgeagen',
    url: SITE_URL,
    description: 'AI commerce infrastructure for conversational product discovery and shopping agents.',
  }
}
