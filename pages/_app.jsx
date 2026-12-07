import Head from 'next/head'
import '../styles/globals.css'
import Layout from '../components/Layout'
import Analytics from '../components/Analytics'

export default function App({ Component, pageProps }) {
  return (
    <>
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
