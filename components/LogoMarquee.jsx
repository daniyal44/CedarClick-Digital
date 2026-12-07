import { marqueeItems } from '../data/site'

export default function LogoMarquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="border-y border-line bg-cream-soft">
      <div className="shell py-6 sm:py-7">
        <div className="marquee-mask mask-fade-x overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-12 pr-12">
            {items.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="shrink-0 font-display text-lg font-semibold tracking-tight text-ink/40 transition-colors hover:text-ink/70 sm:text-xl"
                aria-hidden={index >= marqueeItems.length ? 'true' : undefined}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
