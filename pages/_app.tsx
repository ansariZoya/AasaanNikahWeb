import type { AppProps } from 'next/app'
import Head from 'next/head'
import '../src/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Aasaan Nikah - Your Journey to Blessed Marriage</title>
        <meta name="description" content="A Shariah-compliant platform for practicing Muslims seeking a compatible life partner. Find your blessed match with Islamic values at the center." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="Islamic matrimonial, Muslim marriage, Nikah, Shariah compliant, halal dating, Islamic matchmaking" />
        <meta name="author" content="Aasaan Nikah Team" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aasaannikah.com/" />
        <meta property="og:title" content="Aasaan Nikah - Your Journey to Blessed Marriage" />
        <meta property="og:description" content="A Shariah-compliant platform for practicing Muslims seeking a compatible life partner." />
        <meta property="og:image" content="/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://aasaannikah.com/" />
        <meta property="twitter:title" content="Aasaan Nikah - Your Journey to Blessed Marriage" />
        <meta property="twitter:description" content="A Shariah-compliant platform for practicing Muslims seeking a compatible life partner." />
        <meta property="twitter:image" content="/og-image.jpg" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Theme color */}
        <meta name="theme-color" content="#10b981" />
        <meta name="msapplication-TileColor" content="#10b981" />
        
        {/* Preload fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}