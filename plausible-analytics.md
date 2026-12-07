# Plausible Analytics — integration notes

How privacy-friendly analytics is wired into the Cedar Click site, how to point it at a different domain, and how to verify it is recording without cookies or a consent banner.

## How it is implemented

Analytics is optional and environment-driven. `components/Analytics.jsx` loads a provider only when its environment variable is set:

```bash
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=cedarclick.com
```

```jsx
<Script
  data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
  src="https://plausible.io/js/script.js"
  strategy="afterInteractive"
/>
```

- `data-domain` tells Plausible which site the pageviews belong to.
- `strategy="afterInteractive"` keeps the tracker out of the critical rendering path.
- With the variable blank, no Plausible script loads.
- No npm package, no initialization call, and no API key are required for the hosted version.
- The script is cookie-free and does not collect personal data.

## Configure your domain

1. Create a site in [plausible.io](https://plausible.io) using the production domain, for example `cedarclick.com`.
2. Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` in `.env.local` and in your host’s environment settings.
3. Deploy. No other configuration is needed.

For local development, pageviews from `localhost` are normally ignored by Plausible unless you add it as a site or use the development-mode flag. That is intentional — it keeps local testing out of production reports.

### Self-hosted Plausible

If you run Plausible on your own infrastructure, replace the `src` with your instance’s script URL, for example:

```jsx
<Script
  data-domain="cedarclick.com"
  src="https://analytics.example.com/js/script.js"
  strategy="afterInteractive"
/>
```

## Custom events

The script exposes `window.plausible`. Use it for meaningful product or marketing actions, not for every click:

```js
// A contact form submission
window.plausible?.('Contact Form Submit', {
  props: { reason: 'AI automation', budget: '$15k–$40k' },
})

// A newsletter signup
window.plausible?.('Newsletter Signup')
```

Plausible supports custom event goals and property filters in the dashboard. Keep event names stable and documented so reports remain comparable over time.

## Verify the integration

1. Open the deployed site in a normal browser (not an ad blocker).
2. In Plausible, open **Realtime** for the site.
3. Navigate between two pages and confirm the pageviews appear within a few seconds.
4. Check that `data-domain` exactly matches the domain configured in Plausible — a mismatch is the most common cause of missing data.
5. If the site is served from a subdomain, use the full subdomain as `data-domain`.

## Privacy notes

| Property | What it means for this site |
| --- | --- |
| No cookies | No consent banner is required for analytics under GDPR/PECR in most configurations. |
| No personal data | IP addresses are not stored; visitors are not profiled across sites. |
| Lightweight | Roughly 1 KB, with negligible impact on Core Web Vitals. |
| Data ownership | Reports stay in your Plausible account; the site collects nothing server-side. |

Plausible is not a substitute for legal advice. If your organisation has specific consent requirements, confirm the configuration with your counsel.

## Troubleshooting

- **No data after deploy** — confirm `data-domain` matches the account, then check the browser network tab for a request to `/js/script.js` and `/api/event`.
- **Local pageviews missing** — expected; localhost is excluded unless explicitly configured.
- **Ad blockers** — some visitors block analytics scripts. This under-reports traffic but does not affect the site.
- **Route changes not recorded** — Plausible’s script handles history changes automatically in this setup. If you add a custom router or SPA navigation layer, verify pageview tracking separately.
