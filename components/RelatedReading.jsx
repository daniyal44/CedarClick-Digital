import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

/**
 * RelatedReading — compact, crawlable internal links to guides and notes.
 * Used on service, category and industry pages to connect commercial pages
 * with editorial depth.
 */
export default function RelatedReading({ title = 'Related reading', description, links = [], className = '' }) {
  if (!links.length) return null

  return (
    <section className={`rounded-4xl border border-line bg-white p-6 sm:p-8 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Keep reading</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{title}</h2>
          {description ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p> : null}
        </div>
      </div>

      <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group flex items-start justify-between gap-4 border-b border-line pb-3">
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-brand-500">
                  {link.meta}
                </span>
                <span className="mt-1 block text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                  {link.label}
                </span>
              </span>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
