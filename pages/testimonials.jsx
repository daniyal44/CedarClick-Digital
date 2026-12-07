import Link from 'next/link'
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { commitments, processSteps } from '../data/site'
import { photos } from '../data/images'

export default function TestimonialsPage() {
  return (
    <>
      <Seo
        title="Client Experience Standards"
        description="How Cedar Click works with clients: named senior leads, written scope, account ownership, plain reporting and a strict no-invented-proof policy. Verified references available on request."
      />

      <PageHero
        eyebrow="Client experience"
        title="What working with us looks like."
        description="We do not publish invented testimonials, ratings or client logos. These are the standards we commit to, and verified client references are shared during the proposal process with permission."
        breadcrumbs={[{ label: 'Client experience' }]}
        image={photos.teamMeeting}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Proof policy</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Client names, quotes and results are published only with written permission and verified facts. Ask for relevant references during your proposal conversation.
            </p>
            <Link href="/contact" className="btn btn-primary mt-5 w-full">
              Request references
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our commitments"
              title="Six standards, in writing."
              description="These are the behaviours that decide whether an engagement feels calm and accountable — or like a monthly surprise."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 50} className="h-full">
                <div className="flex h-full gap-4 rounded-3xl border border-line bg-white p-6">
                  <span className="font-display text-3xl font-semibold text-brand-200">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-ink">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>What you receive</Eyebrow>
                <h2 className="display-md mt-4">A process you can audit.</h2>
                <p className="lede mt-5">
                  Every engagement follows the same spine: a documented diagnosis, a prioritised plan, visible execution and a monthly review against agreed measures.
                </p>
                <div className="mt-8 rounded-3xl border border-line bg-cream-soft p-6">
                  <p className="text-sm font-bold text-ink">No hostage tactics</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Accounts, analytics, content, code and data remain yours. If you ever leave, you leave with everything.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {processSteps.map((step) => (
                  <Reveal key={step.number}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-cream-soft p-5">
                      <span className="font-mono text-xs font-semibold text-brand-400">{step.number}</span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {step.deliverables.map((item) => (
                            <li key={item} className="chip">
                              <Check className="h-3 w-3 text-brand-500" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="References"
              title="Ask us for the proof that fits your situation."
              description="During a proposal conversation we can share relevant references, explain what was measured and, where the client permits, connect you directly."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/consultation" className="btn btn-primary btn-lg">
                Request a consultation
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/work" className="btn btn-outline btn-lg">
                See engagement models
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Your experience"
        title="We would like the next review to be yours."
        description="The best way to judge an agency is a small, honest first conversation. We are happy to start there."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See our services', href: '/services' }}
      />
    </>
  )
}
