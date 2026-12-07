import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Search } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { Reveal, SectionHeading } from '../components/ui'
import {
  glossaryCategories,
  glossaryLetters,
  glossaryTerms,
} from '../data/glossary'
import { getService } from '../data/services'
import { site } from '../data/site'
import { photos } from '../data/images'
import { ORG_ID } from '../lib/schema'

export default function GlossaryPage() {
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState('All')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossaryTerms.filter((term) => {
      if (letter !== 'All' && term.letter !== letter) return false
      if (category !== 'All' && term.category !== category) return false
      if (!q) return true
      return `${term.term} ${term.definition} ${term.category}`.toLowerCase().includes(q)
    })
  }, [query, letter, category])

  const grouped = useMemo(() => {
    return filtered.reduce((groups, term) => {
      const existing = groups.find((group) => group.letter === term.letter)
      if (existing) existing.terms.push(term)
      else groups.push({ letter: term.letter, terms: [term] })
      return groups
    }, [])
  }, [filtered])

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTermSet',
        '@id': `${site.url}/glossary#definedtermset`,
        name: 'Cedar Click Digital Marketing Glossary',
        description: 'An A–Z glossary of digital marketing terms covering SEO, AEO, GEO, paid media, content, analytics and more.',
        url: `${site.url}/glossary`,
        inLanguage: 'en',
        publisher: { '@id': ORG_ID },
        hasDefinedTerm: glossaryTerms.map((term) => ({
          '@type': 'DefinedTerm',
          name: term.term,
          description: term.definition,
          inDefinedTermSet: `${site.url}/glossary#definedtermset`,
        })),
      },
    ],
  }

  return (
    <>
      <Seo
        title="Digital Marketing Glossary A–Z"
        description={`An A–Z glossary of ${glossaryTerms.length}+ digital marketing terms: SEO, AEO, GEO, paid media, analytics, content, email, social and AI. Plain-language definitions from Cedar Click.`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Reference · A–Z"
        title="Digital marketing, decoded from A to Z."
        description={`${glossaryTerms.length}+ terms across search, paid media, content, social, email, web, analytics, brand and AI — defined in plain language and linked to the work they describe.`}
        breadcrumbs={[{ label: 'Glossary' }]}
        image={photos.notes}
        actions={
          <>
            <Link href="/articles/digital-marketing-a-to-z" className="btn btn-primary">
              Read the A–Z guide
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn btn-outline">
              Browse services
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">In this glossary</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <p className="font-display text-3xl font-semibold text-brand-800">{glossaryTerms.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">terms</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-brand-800">26</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">letters</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-brand-800">{glossaryCategories.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">categories</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-brand-800">∞</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">updates</p>
              </div>
            </div>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Missing a term?{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand-700 underline underline-offset-2">
                Tell us
              </a>
              .
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <label htmlFor="glossary-search" className="sr-only">
                Search the glossary
              </label>
              <input
                id="glossary-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a term or definition…"
                className="field pl-11"
              />
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by first letter">
              <button
                type="button"
                onClick={() => setLetter('All')}
                aria-pressed={letter === 'All'}
                className={`h-9 min-w-9 rounded-lg border px-2 text-xs font-bold transition ${
                  letter === 'All'
                    ? 'border-brand-700 bg-brand-700 text-white'
                    : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                All
              </button>
              {glossaryLetters.map((group) => (
                <button
                  key={group.letter}
                  type="button"
                  onClick={() => setLetter(group.letter)}
                  aria-pressed={letter === group.letter}
                  className={`h-9 w-9 rounded-lg border text-xs font-bold transition ${
                    letter === group.letter
                      ? 'border-brand-700 bg-brand-700 text-white'
                      : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {group.letter}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => setCategory('All')}
                aria-pressed={category === 'All'}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition ${
                  category === 'All'
                    ? 'border-brand-700 bg-brand-700 text-white'
                    : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                All categories
              </button>
              {glossaryCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition ${
                    category === item
                      ? 'border-brand-700 bg-brand-700 text-white'
                      : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold text-muted" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'term' : 'terms'}
              {query ? ` matching “${query}”` : ''}
            </p>
          </div>

          {grouped.length ? (
            <div className="mt-10 space-y-12">
              {grouped.map((group) => (
                <section key={group.letter} id={`letter-${group.letter}`} className="scroll-mt-28">
                  <div className="flex items-center gap-4 border-b border-line pb-3">
                    <span className="font-display text-4xl font-semibold leading-none text-brand-200">{group.letter}</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                      {group.terms.length} {group.terms.length === 1 ? 'term' : 'terms'}
                    </span>
                  </div>
                  <dl className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {group.terms.map((term) => {
                      const linkedService = term.service ? getService(term.service) : null
                      return (
                        <div key={term.term} className="rounded-2xl border border-line bg-white p-5">
                          <div className="flex items-start justify-between gap-3">
                            <dt className="font-display text-base font-semibold leading-snug text-ink">{term.term}</dt>
                            <span className="shrink-0 rounded-full bg-cream px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-muted">
                              {term.category}
                            </span>
                          </div>
                          <dd className="mt-2 text-sm leading-relaxed text-muted">{term.definition}</dd>
                          {linkedService ? (
                            <Link
                              href={`/services/${linkedService.slug}`}
                              className="link-arrow mt-3 text-[11px]"
                            >
                              {linkedService.title}
                              <ArrowUpRight aria-hidden="true" />
                            </Link>
                          ) : null}
                        </div>
                      )
                    })}
                  </dl>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 p-8 text-center">
              <p className="font-display text-lg font-semibold text-ink">No term matches those filters.</p>
              <p className="mt-2 text-sm text-muted">Try a broader search, or ask us to add the term.</p>
              <a href={`mailto:${site.email}?subject=Glossary%20suggestion`} className="btn btn-primary mt-5">
                Suggest a term
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Use the vocabulary"
              title="Definitions are useful. Decisions are better."
              description="If a term describes a problem you have, the service page explains how we approach it. If you are not sure where it fits, start with a conversation."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/services" className="btn btn-primary">
                Explore all services
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/articles" className="btn btn-outline">
                Read the in-depth guides
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Still unsure?"
        title="Describe the problem in your own words."
        description="You do not need the terminology. Tell us what is not working and we will translate it into a plan."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'Read the blog', href: '/blog' }}
      />
    </>
  )
}
