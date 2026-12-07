import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import ProjectCard from '../../components/ProjectCard'
import CTASection from '../../components/CTASection'
import { Reveal, SectionHeading } from '../../components/ui'
import { projectCategories, projects } from '../../data/projects'
import { photos } from '../../data/images'
import { itemListNode } from '../../lib/schema'

const categories = ['All', ...projectCategories]

export default function WorkPage() {
  const router = useRouter()
  const [active, setActive] = useState('All')

  useEffect(() => {
    const category = router.query.category
    if (typeof category === 'string' && projectCategories.includes(category)) {
      setActive(category)
    } else if (!category) {
      setActive('All')
    }
  }, [router.query.category])

  const filtered = useMemo(
    () => (active === 'All' ? projects : projects.filter((project) => project.category === active)),
    [active]
  )

  return (
    <>
      <Seo
        title="Work & Engagement Models"
        description="How Cedar Click structures search, paid media, lifecycle, content, local SEO, reputation and web engagements. These are illustrative models — not invented client results."
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              itemListNode({
                name: 'Cedar Click engagement models',
                items: projects.map((project) => ({
                  name: project.title,
                  url: `/work/${project.slug}`,
                })),
              }),
            ],
          }),
        }}
      />

      <PageHero
        eyebrow="Work"
        title="Engagement models, not invented results."
        description="We publish verified case studies only with written client permission. Until then, this page shows how we structure the work: the problem, the approach and exactly how success is measured."
        breadcrumbs={[{ label: 'Work' }]}
        image={photos.dashboard}
        actions={
          <Link href="/contact" className="btn btn-primary">
            Request references
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Proof policy</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              No invented client names, logos, quotes or performance numbers. References and approved case studies are shared during the proposal process.
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="rounded-3xl border border-dashed border-amber-300 bg-amber-50/60 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-800">Illustrative engagement models</p>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-ink-soft">
              The models below describe how Cedar Click approaches common business problems. They are not case studies, do not name clients and contain no performance claims. When a client approves a verified case study, it will be published with the measured baseline, the work and the result.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter engagement models by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    active === category
                      ? 'border-brand-700 bg-brand-700 text-white shadow-soft'
                      : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-muted" aria-live="polite">
              Showing {filtered.length} {filtered.length === 1 ? 'model' : 'models'}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 2) * 70} className="h-full">
                <ProjectCard project={project} className="h-full" />
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-sm text-muted">No models in this category yet.</p>
          ) : null}
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeading
                  eyebrow="Case-study standard"
                  title="What a verified case study will include."
                  description="We would rather publish six honest case studies than sixty decorated ones. This is the standard we hold ourselves to."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {[
                  'The client’s permission and approval of every fact and quote.',
                  'The starting baseline, measured before the work began.',
                  'The scope, timeline and trade-offs — including what was not done.',
                  'The result, with the measurement method and its limitations.',
                  'What we would do differently next time.',
                ].map((item, index) => (
                  <Reveal key={item} delay={index * 50}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-cream-soft p-5">
                      <span className="font-mono text-xs font-semibold text-brand-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Your programme"
              title="Bring us a number that needs to move."
              description="A useful first conversation starts with the business outcome, the current constraint and what has already been tried."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/consultation" className="btn btn-primary btn-lg">
                Request a consultation
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/website-audit" className="btn btn-outline btn-lg">
                Get a free website audit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Next step"
        title="Have a brief, or just a hunch?"
        description="Both are welcome. An introductory call is the fastest way to find out whether we are the right team."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
