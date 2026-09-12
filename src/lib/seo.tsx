import { Helmet } from 'react-helmet-async'
import { SITE_URL } from '../data/blog'

const OG_IMAGE = `${SITE_URL}/og-image.png`

type PageMetaProps = {
  title: string
  description: string
  path: string
  ogImage?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function PageMeta({ title, description, path, ogImage, jsonLd }: PageMetaProps) {
  const canonical = `${SITE_URL}${path}`
  const image = ogImage ?? OG_IMAGE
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
      <meta property="og:site_name" content="Edge Agency" />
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
      title={`${title} — Edge Agency`}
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
          name: 'Edge Agency',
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
    name: 'Edge Agency',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [],
    description:
      'Digital agency specializing in web portal development, 3D interactive applications, motion design, and brand identity systems.',
    knowsAbout: [
      'Web Portal Engineering',
      'Interactive Web Applications',
      'Brand Identity Design',
      'Motion Graphics',
      'Serverless Web Architecture',
    ],
  }
}
