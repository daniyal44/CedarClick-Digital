/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  eslint: {
    // Lint is run separately. Keeping build focused on compilation avoids
    // blocking deploys on stylistic rules.
    ignoreDuringBuilds: true,
  },
  // All application pages are .jsx. This keeps the legacy pages/sitemap.xml.js
  // from colliding with the public sitemap index at /sitemap.xml; the live
  // dynamic sitemap is served from /sitemap-index.xml.
  pageExtensions: ['jsx'],
  async redirects() {
    return [
      { source: '/portfolio', destination: '/work', permanent: true },
      { source: '/workpage', destination: '/work', permanent: true },
      { source: '/pricing', destination: '/engagement', permanent: true },
      { source: '/insights', destination: '/articles', permanent: true },
      { source: '/insights/:slug', destination: '/articles', permanent: true },
      { source: '/blog/cedar-click-search-visibility-lab', destination: '/blog/tracking-ai-answer-visibility', permanent: true },
      { source: '/webdevpage', destination: '/services/web-development', permanent: true },
      { source: '/aiintegrationpage', destination: '/services/ai-marketing', permanent: true },
      { source: '/uxdesign', destination: '/services/ux-ui-design', permanent: true },
      { source: '/digitalmarket', destination: '/services/seo', permanent: true },
      { source: '/services/full-stack-development', destination: '/services/web-development', permanent: true },
      { source: '/services/ai-automation', destination: '/services/ai-marketing', permanent: true },
      { source: '/services/ui-ux-design', destination: '/services/ux-ui-design', permanent: true },
      { source: '/services/seo-marketing', destination: '/services/seo', permanent: true },
      { source: '/services/content-creation', destination: '/services/content-strategy', permanent: true },
      { source: '/services/data-analytics', destination: '/services/marketing-dashboards', permanent: true },
      { source: '/services/cyber-security', destination: '/services/online-reputation-management', permanent: true },
      { source: '/services/quality-assurance', destination: '/services/conversion-rate-optimization', permanent: true },
      { source: '/services/rapid-prototyping', destination: '/services/landing-page-design', permanent: true },
      { source: '/work/northline-analytics-platform', destination: '/work/b2b-saas-search-visibility', permanent: true },
      { source: '/work/pacebank-fintech-mvp', destination: '/work/ecommerce-paid-and-lifecycle', permanent: true },
      { source: '/work/atelier-commerce-replatform', destination: '/work/ecommerce-paid-and-lifecycle', permanent: true },
      { source: '/work/fieldnote-brand-system', destination: '/work/b2b-content-authority', permanent: true },
      { source: '/work/lumen-health-patient-portal', destination: '/work/multi-location-local-seo', permanent: true },
      { source: '/work/sentinel-security-hardening', destination: '/work/reputation-and-trust-programme', permanent: true },
      { source: '/work/northline-b2b-search-engine', destination: '/work/b2b-saas-search-visibility', permanent: true },
      { source: '/work/pacebank-paid-media-turnaround', destination: '/work/ecommerce-paid-and-lifecycle', permanent: true },
      { source: '/work/atelier-repeat-revenue', destination: '/work/ecommerce-paid-and-lifecycle', permanent: true },
      { source: '/work/fieldnote-answer-visibility', destination: '/work/b2b-content-authority', permanent: true },
      { source: '/work/lumen-health-local-growth', destination: '/work/multi-location-local-seo', permanent: true },
      { source: '/work/sentinel-reputation-recovery', destination: '/work/reputation-and-trust-programme', permanent: true },
      { source: '/careers/content-strategist', destination: '/careers/content-strategist-writer', permanent: true },
      { source: '/careers/senior-fullstack-engineer', destination: '/careers', permanent: true },
      { source: '/careers/product-designer', destination: '/careers', permanent: true },
      { source: '/careers/ai-automation-engineer', destination: '/careers', permanent: true },
    ]
  },
}

export default nextConfig
