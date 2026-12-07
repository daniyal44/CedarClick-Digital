import Link from 'next/link'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import { PhotoStrip } from '../../components/CoverImage'
import CTASection from '../../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { roles } from '../../data/roles'
import { site, values } from '../../data/site'
import { photos } from '../../data/images'

const hiringSteps = [
  {
    title: 'Intro conversation',
    description: 'Thirty minutes with a practice lead. We talk about the work, what you want next, and answer your questions honestly.',
  },
  {
    title: 'A paid work sample',
    description: 'A short, realistic exercise paid at an agreed rate. No unpaid spec work and no take-home that swallows a weekend.',
  },
  {
    title: 'Meet the team',
    description: 'A conversation with the people you would work with. You get to interview us too.',
  },
  {
    title: 'Decision',
    description: 'A clear written answer within a week of the final conversation, with the terms we discussed.',
  },
]

export default function CareersPage() {
  return (
    <>
      <Seo
        title="Careers & Role Profiles"
        description="How Cedar Click hires: paid work samples, a clear process and role profiles for search, paid media, content and analytics. We do not publish fake vacancies."
      />

      <PageHero
        eyebrow="Careers"
        title="How we hire — without fake vacancies."
        description="We publish role profiles to explain the kind of work we hire for. A profile is not a live vacancy. When a role opens, it is confirmed directly and the process below applies."
        breadcrumbs={[{ label: 'Careers' }]}
        actions={
          <a href={`mailto:${site.email}?subject=Open%20application`} className="btn btn-primary">
            Send an open application
            <ArrowUpRight aria-hidden="true" />
          </a>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Role profiles</p>
            <ul className="mt-4 space-y-3">
              {roles.map((role) => (
                <li key={role.slug}>
                  <Link href={`/careers/${role.slug}`} className="group flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-ink transition-colors group-hover:text-brand-700">{role.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              These are not advertised vacancies. Send an introduction if your experience fits.
            </p>
          </div>
        }
      />

      <section className="section border-b border-line bg-white">
        <div className="shell">
          <Reveal>
            <PhotoStrip
              images={[
                { ...photos.collaboration, caption: 'Remote-first, async-friendly' },
                { ...photos.workshop, caption: 'Senior people, close to the work' },
                { ...photos.desk, caption: 'Deep work is protected' },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Why here"
              title="The conditions for good work."
              description="We cannot promise every project will be easy. We can promise the environment will be sane, the standards clear and the work visible."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Role profiles"
              title="The kind of work we hire for."
              description="A profile explains the discipline, not a promise of an opening. Compensation and terms are discussed individually."
            />
          </Reveal>

          <div className="mt-10 overflow-hidden rounded-3xl border border-line">
            <ul className="divide-y divide-line">
              {roles.map((role) => (
                <li key={role.slug}>
                  <Link href={`/careers/${role.slug}`} className="group grid gap-3 px-5 py-6 transition-colors hover:bg-cream-soft md:grid-cols-12 md:items-center md:gap-4 md:px-7">
                    <div className="md:col-span-6">
                      <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand-700">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{role.team} · {role.type}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft md:col-span-4">
                      <MapPin className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
                      {role.location}
                    </div>
                    <div className="flex justify-end md:col-span-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-all group-hover:border-brand-300 group-hover:bg-brand-50 group-hover:text-brand-700">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-sm text-muted">
            Nothing fits?{' '}
            <a href={`mailto:${site.email}?subject=Open%20application`} className="font-semibold text-brand-700 underline underline-offset-4">
              Send an open application
            </a>{' '}
            — we read every one that shows the work.
          </p>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Hiring process</Eyebrow>
                <h2 className="display-md mt-4">No gauntlet. No ghosting.</h2>
                <p className="lede mt-5">
                  Four conversations, one paid exercise and a clear decision. You will always hear back.
                </p>
                <div className="mt-8 rounded-3xl bg-brand-950 p-6 text-cream">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-200/60">Our commitment</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-100/75">
                    Every applicant gets a response. Every interviewee gets feedback. Every work sample is paid.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {hiringSteps.map((step, index) => (
                  <Reveal key={step.title} delay={index * 50}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 font-mono text-xs font-bold text-brand-700 ring-1 ring-brand-100">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Careers"
        title="Show us the work you are proud of."
        description="Send a portfolio, a campaign or a short note about a growth problem you solved well. We care more about how you think than how your CV is formatted."
        primary={{ label: 'Send an introduction', href: '/contact' }}
        secondary={{ label: 'Practice areas', href: '/team' }}
      />
    </>
  )
}
