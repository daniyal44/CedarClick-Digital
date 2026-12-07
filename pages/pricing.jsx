import { useEffect } from 'react'
import { useRouter } from 'next/router'

// Legacy route. Pricing is scoped per engagement, so /pricing now redirects
// to the engagement page. next.config.mjs also applies a permanent redirect.
export default function PricingRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/engagement')
  }, [router])

  return (
    <div className="shell flex min-h-[50vh] items-center justify-center py-24">
      <p className="text-sm text-muted">
        Pricing is scoped per engagement.{' '}
        <a className="font-semibold text-brand-700 underline" href="/engagement">
          See how engagement works
        </a>
        .
      </p>
    </div>
  )
}
