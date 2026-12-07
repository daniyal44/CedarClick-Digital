import CoverImage from './CoverImage'
import { projectImage } from '../data/images'

// Tone gradients remain as the loading backdrop and as the colour wash over
// each photograph, so cards keep their identity when images are slow or
// blocked.
const palettes = {
  brand: { from: '#0E3B35', via: '#145C52', to: '#226F62' },
  amber: { from: '#B8741B', via: '#D99324', to: '#EFB855' },
  coral: { from: '#A23122', via: '#C23F2B', to: '#DB6A50' },
  sky: { from: '#1E4782', via: '#2359A1', to: '#4A8BD6' },
  violet: { from: '#4C1D95', via: '#6D28D9', to: '#8B5CF6' },
  emerald: { from: '#064E3B', via: '#047857', to: '#10B981' },
}

export default function ProjectVisual({ project, className = '', priority = false, sizes, label = true }) {
  const p = palettes[project.tone] || palettes.brand
  const image = projectImage(project.slug)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.from} 0%, ${p.via} 55%, ${p.to} 100%)` }}
    >
      <CoverImage
        src={image.src}
        alt={image.alt}
        tone={project.tone}
        sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw'}
        priority={priority}
        className="absolute inset-0 h-full w-full"
      />

      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/55 via-brand-950/5 to-transparent"
        aria-hidden="true"
      />

      {label ? (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-800 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
          {project.category}
        </span>
      ) : null}

      <span className="absolute bottom-4 left-4 right-4 text-[11px] font-semibold text-white/80">
        {project.title}
      </span>
    </div>
  )
}
