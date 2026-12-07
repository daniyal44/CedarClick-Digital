import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Legacy route. Blog content now lives at /blog and long-form guides at
// /articles. next.config.mjs also applies a permanent redirect.
export default function InsightsRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/articles')
  }, [router])

  return (
    <div className="shell flex min-h-[50vh] items-center justify-center py-24">
      <p className="text-sm text-muted">
        This section has moved.{' '}
        <a className="font-semibold text-brand-700 underline" href="/articles">
          Read the articles
        </a>{' '}
        or{' '}
        <a className="font-semibold text-brand-700 underline" href="/blog">
          browse the blog
        </a>
        .
      </p>
    </div>
  )
}
