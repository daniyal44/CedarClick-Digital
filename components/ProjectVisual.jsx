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

export default function ProjectVisual({ project, className = '', priority = false, sizes }) {
  const p = palettes[project.tone] || palettes.brand
  const image = projectImage(project.slug)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.from} 0%, ${p.via} 55%, ${p.to} 100%)` }}
    >
      <div className="absolute inset-0">
        <CoverImage
          src={image.src}
          alt={image.alt}
          tone={project.tone}
          wash={false}
          sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw'}
          priority={priority}
          className="h-full w-full"
        />
      </div>

      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/45 via-brand-950/5 to-transparent"
        aria-hidden="true"
      />
    </div>
  )
}
