import Document, { Html, Head, Main, NextScript } from 'next/document'

export default function AppDocument() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="theme-color" content="#F8F6F0" />
        <meta name="format-detection" content="telephone=no" />
        {/* Google Search Console ownership verification (HTML tag method).
            Rendered in <head> on every page; do not remove. */}
        <meta name="google-site-verification" content="qJrxCPL2ax_70QB7Ziqh5XjSm-TwX25T9hOJuYGWUc8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </body>
    </Html>
  )
}
