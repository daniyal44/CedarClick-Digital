import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import CoverImage from './CoverImage'
import { breadcrumbNode } from '../lib/schema'
import { tone as getTone } from './tones'

export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''} ${className}`}>
      <span className="eyebrow-line" aria-hidden="true" />
      {children}
    </span>
  )
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  light = false,
  className = '',
}) {
  const centered = align === 'center'
  return (
    <div
      className={`flex flex-col gap-6 ${
        centered
          ? 'items-center text-center'
          : action
            ? 'md:flex-row md:items-end md:justify-between'
            : ''
      } ${className}`}
    >
      <div className={centered ? 'max-w-3xl' : 'max-w-3xl'}>
        {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
        <h2 className={`${centered ? 'display-md' : 'display-md'} mt-4 ${light ? 'text-cream' : 'text-ink'}`}>
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-brand-100/75' : 'text-muted'}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function ArrowLink({ href, children, light = false, className = '' }) {
  return (
    <Link
      href={href}
      className={`link-arrow ${light ? 'text-amber-300 hover:text-amber-200' : ''} ${className}`}
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
    </Link>
  )
}

export function Stat({ value, label, light = false }) {
  return (
    <div>
      <div className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${light ? 'text-cream' : 'text-brand-800'}`}>
        {value}
      </div>
      <div className={`mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${light ? 'text-brand-200/70' : 'text-muted'}`}>
        {label}
      </div>
    </div>
  )
}

export function Avatar({ initials, tone = 'brand', size = 'md', light = false }) {
  const t = getTone(tone)
  const sizes = {
    sm: 'h-10 w-10 text-xs',
    md: 'h-12 w-12 text-sm',
    lg: 'h-16 w-16 text-lg',
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold tracking-wide ring-1 ${
        light ? 'bg-white/10 text-cream ring-white/20' : `${t.icon}`
      } ${sizes[size]}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
        <li>
          <Link href="/" className="hover:text-brand-700">
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-line">
                /
              </span>
              {item.href && !last ? (
                <Link href={item.href} className="hover:text-brand-700">
                  {item.label}
                </Link>
              ) : (
                <span className={last ? 'text-ink' : ''} aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
  image,
  breadcrumbs,
  children,
  tone = 'brand',
  className = '',
}) {
  const t = getTone(tone)
  const crumbLd = breadcrumbs
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbNode([
            { name: 'Home', url: '/' },
            ...breadcrumbs.map((item) => ({ name: item.label, url: item.href })),
          ]),
        ],
      }
    : null

  return (
    <section className={`relative overflow-hidden border-b border-line bg-cream-soft ${className}`}>
      {crumbLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-brand-100/70" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full bg-amber-100/30 blur-3xl" aria-hidden="true" />

      <div className="shell relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <div className={`grid gap-10 lg:grid-cols-12 lg:items-end ${breadcrumbs ? 'mt-10' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 className="display-lg mt-5 max-w-4xl">{title}</h1>
            {description ? <p className="lede mt-6 max-w-2xl">{description}</p> : null}
            {actions ? <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div> : null}
          </div>
          {aside ? <div className={`lg:col-span-5 ${t.text}`}>{aside}</div> : null}
        </div>
        {image ? (
          <div className="mt-10 overflow-hidden rounded-3xl border border-line shadow-soft sm:mt-12">
            <CoverImage
              src={image.src}
              alt={image.alt}
              tone={tone}
              priority
              className="aspect-[16/9] sm:aspect-[21/7]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
