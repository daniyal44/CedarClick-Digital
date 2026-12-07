import { Plus } from 'lucide-react'

export default function FaqList({ items = [], className = '' }) {
  return (
    <div className={`divide-y divide-line border-y border-line ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700 sm:text-lg">
              {item.q}
            </h3>
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-brand-700 transition-all duration-300 group-open:rotate-45 group-open:border-brand-200 group-open:bg-brand-50">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-3 max-w-2xl pr-10 text-sm leading-relaxed text-muted sm:text-[15px]">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  )
}
