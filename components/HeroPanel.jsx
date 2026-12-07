import Image from 'next/image'
import { ArrowUpRight, Check, Search, TrendingUp } from 'lucide-react'
import { photos } from '../data/images'

const stages = [
  { label: 'Audit & baseline', state: 'complete' },
  { label: 'Priority map', state: 'active' },
  { label: 'Content & entities', state: 'next' },
  { label: 'Measure & refine', state: 'next' },
]

export default function HeroPanel() {
  return (
    <div className="relative mx-auto w-full max-w-[440px] px-2 sm:px-0">
      <div
        className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-brand-100/70 via-transparent to-amber-100/60 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[1.8rem] border border-line bg-white p-5 shadow-lift sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Search className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">Visibility programme</p>
              <p className="text-[10px] text-muted">Illustrative view</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700 ring-1 ring-brand-100">
            <TrendingUp className="h-3 w-3" aria-hidden="true" />
            Planning
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Programme stages</p>
          <ul className="mt-3 space-y-2">
            {stages.map((stage) => (
              <li
                key={stage.label}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                  stage.state === 'complete'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : stage.state === 'active'
                      ? 'border-brand-200 bg-brand-50 text-brand-800'
                      : 'border-line bg-cream-soft text-ink-soft'
                }`}
              >
                <span className="flex items-center gap-2">
                  {stage.state === 'complete' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <span className={`h-1.5 w-1.5 rounded-full ${stage.state === 'active' ? 'bg-amber-400' : 'bg-line'}`} aria-hidden="true" />
                  )}
                  {stage.label}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.12em] opacity-60">
                  {stage.state === 'complete' ? 'Done' : stage.state === 'active' ? 'Now' : 'Next'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
          {[
            ['SEO', 'Intent & rankings'],
            ['AEO', 'Direct answers'],
            ['GEO', 'Entity evidence'],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
              <p className="mt-1 font-display text-[11px] font-semibold leading-tight text-ink">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -left-5 top-[42%] hidden rounded-2xl border border-line bg-white p-3.5 shadow-lift sm:block">
        <div className="flex items-center gap-2.5">
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-brand-100">
            <Image
              src={photos.teamMeeting.src}
              alt={photos.teamMeeting.alt}
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-ink">Working in the open</p>
            <p className="text-[10px] text-muted">Weekly sessions · real work</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -right-2 hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 shadow-lift sm:flex">
        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
        <span className="text-[11px] font-bold text-ink">Built for answer engines</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
      </div>
    </div>
  )
}
