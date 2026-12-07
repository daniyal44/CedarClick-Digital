// Safe analytics helper. Events are pushed to GTM's dataLayer when present and
// forwarded to gtag when GA4 is loaded. No personal data should be passed here.

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return

  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: name, ...params })

    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params)
    }
  } catch {
    // Analytics must never break a user interaction.
  }
}
