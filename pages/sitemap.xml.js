import { services } from '../data/services'
import { blogPosts } from '../data/blog'
import { articles } from '../data/articles'
import { projects } from '../data/projects'
import { site } from '../data/site'

function url(loc, lastmod, changefreq = 'monthly', priority = '0.7') {
  return `<url><loc>${site.url}${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
}

export default function Sitemap() {
  return null
}

export async function getServerSideProps({ res }) {
  const today = new Date().toISOString().split('T')[0]

  const staticPages = [
    ['/', '1.0', 'weekly'],
    ['/services', '0.9', 'weekly'],
    ['/work', '0.8', 'monthly'],
    ['/blog', '0.9', 'weekly'],
    ['/articles', '0.9', 'weekly'],
    ['/glossary', '0.8', 'weekly'],
    ['/about', '0.7', 'monthly'],
    ['/team', '0.6', 'monthly'],
    ['/testimonials', '0.6', 'monthly'],
    ['/process', '0.6', 'monthly'],
    ['/engagement', '0.7', 'monthly'],
    ['/faq', '0.6', 'monthly'],
    ['/contact', '0.8', 'monthly'],
    ['/careers', '0.5', 'monthly'],
    ['/privacy', '0.2', 'yearly'],
    ['/terms', '0.2', 'yearly'],
  ]

  const entries = [
    ...staticPages.map(([loc, priority, changefreq]) => url(loc, today, changefreq, priority)),
    ...services.map((service) => url(`/services/${service.slug}`, today, 'monthly', '0.7')),
    ...projects.map((project) => url(`/work/${project.slug}`, today, 'monthly', '0.6')),
    ...blogPosts.map((post) => url(`/blog/${post.slug}`, post.updated || post.date, 'monthly', '0.7')),
    ...articles.map((article) => url(`/articles/${article.slug}`, article.updated || article.date, 'monthly', '0.8')),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
  res.write(xml)
  res.end()

  return { props: {} }
}
