import { ArrowUpRight, ViewMoreIcon } from 'lucide-react'
import Link from 'next/link'
import ServiceIcon from './ServiceIcon'
import { tone as getTone } from './tones'

export default function ServiceCard({ service, className = '' }) {
  const t = getTone(service.tone)
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg sm:p-7 ${className}`}
    >
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${t.gradient} transition-transform duration-500 ease-smooth group-hover:scale-x-100`}
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-4">
        <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
          <ServiceIcon name={service.icon} className="h-5 w-5" />
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-700">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.tagline}</p>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 text-[11px]">
        <span className={`font-bold uppercase tracking-[0.12em] ${t.text}`}>{service.categoryShort || service.category}</span>
        <span className="font-semibold text-muted">{service.timeline}</span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-muted" style={{ opacity: 0, transition: 'opacity 200ms ease' }}">
        <ViewMoreIcon name="arrow-down-right" className="h-4 w-4" aria-hidden="true" /> Learn more
      </div>
    </Link>
  )
}