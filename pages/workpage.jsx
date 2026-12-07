import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function WorkpageRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/work')
  }, [router])

  return (
    <div className="shell flex min-h-[50vh] items-center justify-center py-24">
      <p className="text-sm text-muted">
        This page has moved to <a className="font-semibold text-brand-700 underline" href="/work">our work</a>.
      </p>
    </div>
  )
}
