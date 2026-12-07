// Compact constructor for service records. Keeps the catalog readable while the
// index normalises it into the full shape used by cards and detail pages.
export function s(slug, title, options = {}) {
  return {
    slug,
    title,
    shortTitle: options.shortTitle || title,
    categorySlug: options.category || null,
    kicker: options.kicker || options.tagline || title,
    tagline: options.tagline || '',
    summary: options.summary || '',
    icon: options.icon || 'sparkles',
    tone: options.tone,
    timeline: options.timeline || 'Ongoing',
    featured: Boolean(options.featured),
    deliverables: (options.deliverables || []).map((item) =>
      Array.isArray(item) ? { title: item[0], description: item[1] } : item
    ),
    stats: options.stats || null,
    faqs: (options.faqs || []).map((item) => ({ q: item[0], a: item[1] })),
    relatedSlugs: options.related || [],
  }
}
