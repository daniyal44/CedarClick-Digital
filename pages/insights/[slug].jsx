import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Legacy route. Individual posts now live under /blog and /articles.
export default function InsightsPostRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/articles')
  }, [router])

  return (
    <div className="shell flex min-h-[50vh] items-center justify-center py-24">
      <p className="text-sm text-muted">
        This article has moved.{' '}
        <a className="font-semibold text-brand-700 underline" href="/articles">
          Browse the articles
        </a>{' '}
        or{' '}
        <a className="font-semibold text-brand-700 underline" href="/blog">
          the blog
        </a>
        .
      </p>
    </div>
  )
}
