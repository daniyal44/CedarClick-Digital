import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from './Seo'
import PageHero from './PageHero'
import { Eyebrow, Reveal } from './ui'
import { site } from '../data/site'

export default function LegalPage({ title, seoTitle, summary, updated, sections }) {
  return (
    <>
      <Seo title={seoTitle || title} description={summary} />

      <PageHero
        eyebrow="Legal"
        title={title}
        description={summary}
        breadcrumbs={[{ label: title }]}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Document details</p>
            <dl className="mt-4 space-y-3">
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-xs text-muted">Last updated</dt>
                <dd className="text-sm font-semibold text-ink">{updated}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-xs text-muted">Applies to</dt>
                <dd className="text-sm font-semibold text-ink">{site.url.replace(/^https?:\/\//, '')}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-xs text-muted">Questions</dt>
                <dd className="text-sm font-semibold text-ink">{site.email}</dd>
              </div>
            </dl>
            <a href={`mailto:${site.email}`} className="link-arrow mt-5">
              Contact us
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Contents</Eyebrow>
                <nav aria-label="Document contents" className="mt-4">
                  <ol className="space-y-2">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-start gap-3 rounded-xl px-1 py-1.5 text-sm text-ink-soft transition-colors hover:text-brand-700"
                        >
                          <span className="mt-0.5 font-mono text-[10px] font-semibold text-brand-300">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="leading-snug">{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <div className="mt-6 rounded-2xl border border-line bg-cream-soft p-4 text-xs leading-relaxed text-muted">
                  This document is provided in plain language. If anything is unclear, ask us before you rely on it.
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <Reveal>
                <div className="prose-article max-w-3xl">
                  {sections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-28">
                      <h2>{section.title}</h2>
                      {section.blocks.map((block, index) => {
                        if (block.type === 'list') {
                          return (
                            <ul key={index}>
                              {block.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )
                        }
                        if (block.type === 'h3') {
                          return <h3 key={index}>{block.text}</h3>
                        }
                        return <p key={index}>{block.text}</p>
                      })}
                    </section>
                  ))}
                </div>

                <div className="mt-12 flex flex-col gap-4 rounded-3xl border border-line bg-cream-soft p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-base font-semibold text-ink">Questions about this policy?</p>
                    <p className="mt-1 text-sm text-muted">Write to us and we will answer plainly.</p>
                  </div>
                  <a href={`mailto:${site.email}`} className="btn btn-primary shrink-0">
                    Email the agency
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-6 text-xs text-muted">
                  See also our{' '}
                  <Link href={title === 'Privacy Policy' ? '/terms' : '/privacy'} className="font-semibold text-brand-700 underline underline-offset-2">
                    {title === 'Privacy Policy' ? 'Terms of Service' : 'Privacy Policy'}
                  </Link>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
