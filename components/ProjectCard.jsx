import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({ project, className = '' }) {
  return (
    <article className={`group overflow-hidden rounded-3xl border border-line bg-white p-2.5 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift ${className}`}>
      <Link href={`/work/${project.slug}`} className="block">
        <ProjectVisual
          project={project}
          className="aspect-[4/3] rounded-[1.4rem]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="px-3 pb-4 pt-6 sm:px-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
            <span className="text-brand-600">{project.category}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line" />
            <span>{project.client}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line" />
            <span>{project.year}</span>
          </div>
          <div className="mt-3 flex items-start justify-between gap-4">
            <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-brand-700 sm:text-[1.4rem]">
              {project.title}
            </h3>
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-700">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.services.slice(0, 3).map((service) => (
              <span key={service} className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink-soft">
                {service}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  )
}
