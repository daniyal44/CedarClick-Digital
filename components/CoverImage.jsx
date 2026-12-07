import Image from 'next/image'

/**
 * CoverImage — the single way photography enters the site.
 *
 * Renders a next/image fill inside a relative container with a brand-safe
 * gradient wash, a subtle hover zoom for cards, and a neutral background so
 * layout never collapses while the photo loads.
 */
export default function CoverImage({
  src,
  alt,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  zoom = true,
  overlay = false,
  wash = true,
  tone = 'brand',
}) {
  const washClass = {
    brand: 'from-brand-950/45',
    amber: 'from-amber-950/40',
    coral: 'from-coral-900/40',
    sky: 'from-skybrand-900/40',
    violet: 'from-violet-950/40',
    emerald: 'from-emerald-950/40',
  }[tone] || 'from-brand-950/45'

  return (
    <div className={`relative overflow-hidden bg-brand-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${zoom ? 'transition-transform duration-700 ease-smooth group-hover:scale-[1.05]' : ''}`}
      />
      {wash ? (
        <span
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${washClass} via-transparent to-transparent opacity-70`}
          aria-hidden="true"
        />
      ) : null}
      {overlay ? (
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/60 via-brand-950/10 to-transparent"
          aria-hidden="true"
        />
      ) : null}
    </div>
  )
}

/**
 * PhotoStrip — three editorial photos with short captions.
 * Used as a visual break on the homepage, about, team and careers pages.
 */
export function PhotoStrip({ images = [], className = '' }) {
  if (!images.length) return null

  return (
    <div className={`grid gap-4 sm:grid-cols-3 ${className}`}>
      {images.map((image, index) => (
        <figure
          key={image.src}
          className={`group overflow-hidden rounded-3xl border border-line bg-white p-2 ${
            index === 1 ? 'sm:mt-6' : ''
          }`}
        >
          <CoverImage
            src={image.src}
            alt={image.alt}
            className="aspect-[4/3] rounded-[1.15rem]"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
          {image.caption ? (
            <figcaption className="px-3 pb-2 pt-3 text-xs font-semibold text-muted">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  )
}
