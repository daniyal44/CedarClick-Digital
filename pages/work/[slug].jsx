import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../../components/Seo'
import ProjectVisual from '../../components/ProjectVisual'
import CTASection from '../../components/CTASection'
import { Breadcrumbs, Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { getProject, projects } from '../../data/projects'
import { projectImage } from '../../data/images'
import { breadcrumbNode } from '../../lib/schema'
import { tone as getTone } from '../../components/tones'

export default function ProjectPage({ project, nextProject }) {
  const t = getTone(project.tone)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbNode([
        { name: 'Home', url: '/' },
        { name: 'Work', url: '/work' },
        { name: project.title, url: `/work/${project.slug}` },
      ]),
    ],
  }

  return (
    <>
      <Seo
        title={`Engagement model — ${project.title}`}
        description={project.summary}
        type="article"
        image={projectImage(project.slug).src}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div className="shell relative py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Work', href: '/work' }, { label: project.category }]} />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${t.badge}`}>
                  {project.category}
                </span>
                <span className="rounded-full border border-line bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  {project.year}
                </span>
              </div>
              <h1 className="display-lg mt-5 max-w-3xl">{project.title}</h1>
              <p className="lede mt-5 max-w-2xl">{project.summary}</p>
            </div>

            <div className="lg:col-span-4">
              <dl className="grid grid-cols-2 gap-5 rounded-3xl border border-line bg-white p-6 shadow-soft">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Client</dt>
                  <dd className="mt-1 text-sm font-bold text-ink">{project.client}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Duration</dt>
                  <dd className="mt-1 text-sm font-bold text-ink">{project.duration}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Services</dt>
                  <dd className="mt-1 text-sm font-semibold leading-relaxed text-ink-soft">
                    {project.services.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <Reveal className="mt-12">
            <div className="overflow-hidden rounded-4xl border border-line shadow-lift">
              <ProjectVisual
                project={project}
                priority
                className="aspect-[16/9] sm:aspect-[16/7]"
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="shell py-8">
          <div className="rounded-3xl border border-dashed border-amber-300 bg-amber-50/60 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-800">Illustrative engagement model</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.disclaimer}</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {project.measures.map((measure, index) => (
              <div key={measure.title} className="rounded-3xl border border-line bg-cream-soft p-6">
                <span className="font-mono text-xs font-semibold text-brand-400">
                  Measure {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">{measure.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{measure.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>The challenge</Eyebrow>
                <h2 className="display-md mt-4">Where it started.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={80}>
                <p className="text-xl leading-relaxed text-ink-soft">{project.challenge}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.channels.map((channel) => (
                    <span key={channel} className="chip">
                      {channel}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          <div className="my-16 divider" />

          <Reveal>
            <SectionHeading
              eyebrow="What we did"
              title="The approach that made the difference."
              description="No single clever move — a series of deliberate choices, each tied to something measurable."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {project.approach.map((step, index) => (
              <Reveal key={step.title} delay={index * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="shell">
          <Reveal>
            <div className="rounded-4xl border border-line bg-cream-soft px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
              <Eyebrow>Proof policy</Eyebrow>
              <h2 className="display-sm mt-4">No invented results.</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Cedar Click publishes case studies and client quotes only with written permission and verified facts.
                This page describes how we structure an engagement; it is not a claim about a completed client project.
                During a proposal conversation we can share relevant references and explain exactly what was measured.
              </p>
              <Link href="/contact" className="btn btn-primary mt-7">
                Request references
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white py-10">
        <div className="shell">
          <Link href={`/work/${nextProject.slug}`} className="group flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Next engagement model</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700 sm:text-3xl">
                {nextProject.title}
              </p>
            </div>
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-brand-700 transition-all group-hover:border-brand-300 group-hover:bg-brand-50">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <CTASection
        eyebrow="Your turn"
        title="What would you like the numbers to say?"
        description="Bring us the outcome you need. We will help you find the shortest credible path to it."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'View all results', href: '/work' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: projects.map((project) => ({ params: { slug: project.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const project = getProject(params.slug)
  if (!project) return { notFound: true }

  const index = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(index + 1) % projects.length]

  return { props: { project, nextProject } }
}
