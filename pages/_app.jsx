import Head from 'next/head'
import '../styles/globals.css'
import Layout from '../components/Layout'
import Analytics from '../components/Analytics'
import { organizationNode, websiteNode } from '../lib/schema'

// Entity graph rendered on every page. Stable @ids let search and answer
// engines connect services, articles and pages to one organisation.
const globalLd = {
  '@context': 'https://schema.org',
  '@graph': [organizationNode(), websiteNode()],
}

export default function App({ Component, pageProps }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(globalLd) }}
      />
      <Head>
        {/* Google Search Console ownership verification.
            Rendered in <head> on every page. Do not remove. */}
        <meta
          name="google-site-verification"
          content="qJrxCPL2ax_70QB7Ziqh5XjSm-TwX25T9hOJuYGWUc8"
        />
      </Head>
      <Analytics />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  )
}
