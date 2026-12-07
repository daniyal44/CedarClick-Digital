import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from './Seo'
import PageHero from './PageHero'
import PostCard from './PostCard'
import CTASection from './CTASection'
import { Reveal } from './ui'

export default function ArchivePage({
  eyebrow,
  title,
  description,
  items,
  basePath,
  backHref,
  backLabel,
  seoTitle,
  seoDescription,
  countLabel = 'articles',
}) {
  return (
    <>
      <Seo
        title={seoTitle || title}
        description={seoDescription || description}
        pageType="CollectionPage"
      />

      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={[{ label: backLabel, href: backHref }, { label: title }]}
        actions={
          <Link href={backHref} className="btn btn-outline">
            Back to {backLabel.toLowerCase()}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">In this archive</p>
            <p className="mt-3 font-display text-4xl font-semibold text-brand-800">{items.length}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{countLabel}</p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <PostCard post={item} basePath={basePath} className="h-full" />
                </div>
              </Reveal>
            ))}
          </div>

          {items.length === 0 ? (
            <p className="mt-16 text-center text-sm text-muted">
              Nothing published in this archive yet.
            </p>
          ) : null}
        </div>
      </section>

      <CTASection
        eyebrow="Keep exploring"
        title="Want this thinking applied to your business?"
        description="Bring us the goal and the constraint. We will tell you what we would do first, second and not at all."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
