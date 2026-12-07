import Link from 'next/link'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { photos } from '../data/images'

const criteria = [
  'Written client permission and approval of every fact and quote.',
  'A baseline measured before the work began.',
  'The scope, timeline and trade-offs, including what was not done.',
  'The result with the measurement method and its limitations.',
  'What we would do differently next time.',
]

export default function CaseStudiesPage() {
  return (
    <>
      <Seo
        title="Case Study Policy & Standards"
        description="Cedar Click’s case-study policy: verified results only, written client permission, baseline data and clear measurement limitations. Request references during a proposal conversation."
      />

      <PageHero
        eyebrow="Case studies"
        title="Verified proof only."
        description="We do not publish invented client names, logos, quotes or results. This page explains the standard a Cedar Click case study must meet before it appears on the site."
        breadcrumbs={[{ label: 'Case studies' }]}
        image={photos.professional}
        actions={
          <>
            <Link href="/work" className="btn btn-primary">
              See engagement models
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Request references
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Current status</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              No client case studies are published on this site yet. Verified references can be discussed during a proposal conversation.
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The standard</Eyebrow>
                <h2 className="display-md mt-4">What a real case study must include.</h2>
                <p className="lede mt-5">
                  A case study is useful only if a buyer can understand the starting point, the work and the measurement. Decorative results without context are not proof.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {criteria.map((item, index) => (
                  <Reveal key={item} delay={index * 50}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5">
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

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="In the meantime"
              title="Use the engagement models."
              description="Our work page describes how we structure common programmes and exactly how success is measured. These are illustrative models, not client results."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/work" className="btn btn-primary btn-lg">
                Explore engagement models
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/consultation" className="btn btn-outline btn-lg">
                Request a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="References"
        title="Ask for proof that fits your situation."
        description="Tell us the market and the problem. We will share relevant references and explain what was measured."
        primary={{ label: 'Request references', href: '/contact' }}
        secondary={{ label: 'See engagement models', href: '/work' }}
      />
    </>
  )
}
