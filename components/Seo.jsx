import Head from 'next/head'
import { useRouter } from 'next/router'
import { site } from '../data/site'
import { socialImage } from '../data/images'
import { webPageNode } from '../lib/schema'

function clampText(text, max = 158) {
  const value = String(text || '').replace(/\s+/g, ' ').trim()
  if (value.length <= max) return value
  const cut = value.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const boundary = lastSpace > 80 ? lastSpace : max - 1
  return `${cut.slice(0, boundary).trim()}…`
}

export default function Seo({
  title,
  description = site.description,
  image = socialImage.src,
  type = 'website',
  pageType = 'WebPage',
  noIndex = false,
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  author,
  speakable = true,
}) {
  const router = useRouter()
  const asPath = typeof router?.asPath === 'string' ? router.asPath : '/'
  const path = asPath === '/' ? '/' : asPath.split('?')[0].split('#')[0]
  const brandSuffix = ` | ${site.name}`
  const includesBrand = typeof title === 'string' && title.includes(site.name)
  const fullTitle = title
    ? includesBrand
      ? title
      : title.length + brandSuffix.length <= 65
        ? `${title}${brandSuffix}`
        : title
    : `${site.name} — ${site.tagline}`
  const canonical = `${site.url}${path === '/' ? '' : path}`
  const absoluteImage = image.startsWith('http') ? image : `${site.url}${image}`
  const cleanDescription = clampText(description)
  const authorName = author?.name || site.name

  const pageNode = webPageNode({
    url: canonical,
    title: fullTitle,
    description: cleanDescription,
    type: pageType,
    speakable,
  })

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={cleanDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="author" content={authorName} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={cleanDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={title || site.tagline} />

      {type === 'article' && publishedTime ? (
        <meta property="article:published_time" content={publishedTime} />
      ) : null}
      {type === 'article' && modifiedTime ? (
        <meta property="article:modified_time" content={modifiedTime} />
      ) : null}
      {type === 'article' && section ? <meta property="article:section" content={section} /> : null}
      {type === 'article'
        ? tags.map((tag) => <meta key={tag} property="article:tag" content={tag} />)
        : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={cleanDescription} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={title || site.tagline} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageNode) }}
      />
    </Head>
  )
}
