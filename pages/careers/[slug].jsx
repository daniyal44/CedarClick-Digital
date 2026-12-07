import Link from 'next/link'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import Seo from '../../components/Seo'
import CoverImage from '../../components/CoverImage'
import CTASection from '../../components/CTASection'
import { Breadcrumbs, Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { getRole, roles } from '../../data/roles'
import { site } from '../../data/site'
import { photos } from '../../data/images'
import { breadcrumbNode } from '../../lib/schema'

export default function RolePage({ role, otherRoles }) {
  const applyHref = `mailto:${site.email}?subject=${encodeURIComponent(`Open application — ${role.title}`)}`

  return (
    <>
      <Seo title={`${role.title} — Role profile`} description={role.summary} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              breadcrumbNode([
                { name: 'Home', url: '/' },
                { name: 'Careers', url: '/careers' },
                { name: role.title, url: `/careers/${role.slug}` },
              ]),
            ],
          }),
        }}
      />

      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div className="shell relative py-12 sm:py-16">
          <Breadcrumbs items={[{ label: 'Careers', href: '/careers' }, { label: role.title }]} />

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow>{role.team} · Role profile</Eyebrow>
              <h1 className="display-lg mt-5">{role.title}</h1>
              <p className="lede mt-5 max-w-2xl">{role.summary}</p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="chip">
                  <MapPin className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
                  {role.location}
                </span>
                <span className="chip">{role.type}</span>
                <span className="chip">Compensation discussed individually</span>
              </div>

              <div className="mt-6 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-4 text-sm leading-relaxed text-ink-soft">
                This is a role profile, not an advertised vacancy. If your experience fits, send an open application and we will keep it on file.
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={applyHref} className="btn btn-primary">
                  Send an open application
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <Link href="/careers" className="btn btn-outline">
                  All role profiles
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-brand-950 p-6 text-cream shadow-soft">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-200/70">At a glance</p>
                <dl className="mt-4 space-y-3.5">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-xs text-brand-100/60">Practice</dt>
                    <dd className="text-sm font-semibold text-cream">{role.team}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-xs text-brand-100/60">Location</dt>
                    <dd className="text-right text-sm font-semibold text-cream">{role.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-xs text-brand-100/60">Type</dt>
                    <dd className="text-sm font-semibold text-cream">{role.type}</dd>
                  </div>
                </dl>
                <a href={applyHref} className="btn btn-amber btn-sm mt-6 w-full">
                  Send an application
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <Reveal>
            <CoverImage
              src={photos.collaboration.src}
              alt={photos.collaboration.alt}
              priority
              className="aspect-[16/9] rounded-4xl border border-line shadow-soft sm:aspect-[21/8]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="prose-article max-w-3xl">
                  <h2 className="!mt-0">The work</h2>
                  <p>{role.about}</p>

                  <h3>What this role typically does</h3>
                  <ul>
                    {role.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>What we look for</h3>
                  <ul>
                    {role.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {role.niceToHave ? (
                    <>
                      <h3>Nice to have</h3>
                      <ul>
                        {role.niceToHave.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}

                  <h3>How to apply</h3>
                  <p>
                    Email your CV and something that shows your work — a portfolio, a campaign, a case study or a short note about a problem you are proud of solving. No cover letter template needed; we are more interested in how you think.
                  </p>
                </div>

                <div className="mt-10 rounded-3xl border border-line bg-cream-soft p-6">
                  <h2 className="font-display text-lg font-semibold text-ink">What we commit to</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {[
                      'A response to every application.',
                      'Feedback after every interview.',
                      'Paid work samples.',
                      'Clear terms before any start date.',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <Reveal delay={80}>
                <div className="space-y-5 lg:sticky lg:top-28">
                  <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
                    <h2 className="font-display text-lg font-semibold text-ink">Apply in one email</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Send your CV and a link to your work to our inbox. A human reads every application.
                    </p>
                    <a href={applyHref} className="btn btn-primary mt-5 w-full">
                      Send an open application
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                    <p className="mt-3 text-center text-[11px] text-muted">{site.email}</p>
                  </div>

                  <div className="rounded-3xl border border-line bg-white p-6">
                    <h2 className="font-display text-base font-semibold text-ink">Other role profiles</h2>
                    <ul className="mt-4 space-y-3">
                      {otherRoles.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/careers/${item.slug}`}
                            className="group block border-b border-line pb-3 last:border-0 last:pb-0"
                          >
                            <span className="block text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-muted">{item.location} · {item.type}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Not quite right?"
              title="We still want to hear from good people."
              description="If you are excellent at something adjacent, send an open application. The right role sometimes appears after the right person does."
              align="center"
            />
            <div className="mt-8 flex justify-center">
              <a href={`mailto:${site.email}?subject=Open%20application`} className="btn btn-primary btn-lg">
                Send an open application
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Careers at Cedar Click"
        title="Small team. Real ownership. Good work."
        description="We keep the agency senior, the planning honest and the client list interesting. If that sounds right, introduce yourself."
        primary={{ label: 'Email the agency', href: '/contact' }}
        secondary={{ label: 'Practice areas', href: '/team' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: roles.map((role) => ({ params: { slug: role.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const role = getRole(params.slug)
  if (!role) return { notFound: true }

  const otherRoles = roles.filter((item) => item.slug !== role.slug)

  return { props: { role, otherRoles } }
}
