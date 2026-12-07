import Head from 'next/head'
import { useRouter } from 'next/router'
import { site } from '../data/site'
import { socialImage } from '../data/images'

export default function Seo({
  title,
  description = site.description,
  image = socialImage.src,
  type = 'website',
  noIndex = false,
}) {
  const router = useRouter()
  const asPath = typeof router?.asPath === 'string' ? router.asPath : '/'
  const path = asPath === '/' ? '/' : asPath.split('?')[0]
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.tagline}`
  const canonical = `${site.url}${path === '/' ? '' : path}`
  const absoluteImage = image.startsWith('http') ? image : `${site.url}${image}`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="author" content={site.name} />
      <link rel="canonical" href={canonical} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={`${site.name} — ${site.tagline}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
    </Head>
  )
}
