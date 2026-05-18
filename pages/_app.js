import '../styles/globals.css'
import Head from 'next/head'
import Script from 'next/script'

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link rel="icon" href="/logo-photo.jpg" />
        <link rel="apple-touch-icon" href="/logo-photo.jpg" />
      </Head>
      <Component {...pageProps} />
      <Script
        src="https://cdn.botpress.cloud/webchat/v3.6/inject.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://files.bpcontent.cloud/2026/05/18/14/20260518144623-JOYQNXXE.js"
        strategy="afterInteractive"
      />
    </>
  )
}
