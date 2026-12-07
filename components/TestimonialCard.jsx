import { Quote } from 'lucide-react'
import { Avatar } from './ui'

export default function TestimonialCard({ item, className = '' }) {
  return (
    <figure className={`flex h-full flex-col rounded-3xl border border-line bg-white p-7 ${className}`}>
      <Quote className="h-7 w-7 text-brand-200" aria-hidden="true" />
      <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">
        <p>“{item.quote}”</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Avatar initials={item.initials} tone={item.tone} />
        <div>
          <div className="text-sm font-bold text-ink">{item.name}</div>
          <div className="text-xs text-muted">
            {item.role}, {item.company}
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
