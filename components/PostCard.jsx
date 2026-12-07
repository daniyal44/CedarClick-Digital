import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import CoverImage from './CoverImage'
import { formatDate } from '../lib/format'
import { postImage } from '../data/images'
import { tone as getTone } from './tones'

export default function PostCard({ post, featured = false, className = '', basePath = '/articles' }) {
  const t = getTone(post.tone)
  const image = postImage(post.slug)
  return (
    <article className={`group ${className}`}>
      <Link href={`${basePath}/${post.slug}`} className="flex h-full flex-col">
        <CoverImage
          src={image.src}
          alt={image.alt}
          tone={post.tone}
          className="mb-5 aspect-[16/10] rounded-2xl"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em]">
          <span className={`rounded-full border px-2.5 py-1 ${t.badge}`}>{post.category}</span>
          <span className="text-muted">{post.readTime}</span>
        </div>

        <h3
          className={`mt-4 font-display font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700 ${
            featured ? 'text-2xl leading-tight sm:text-3xl' : 'text-xl leading-snug'
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="text-xs text-muted">
            <span className="font-semibold text-ink">{post.author}</span> · {formatDate(post.date)}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all group-hover:border-brand-200 group-hover:bg-brand-50 group-hover:text-brand-700">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
