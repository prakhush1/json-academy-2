import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'

export const metadata: Metadata = {
  title: 'JSON Academy – Professional JSON Formatter & Validator',
  description: 'Free online JSON formatter, validator and beautifier for developers. Syntax highlighting, sort keys, minify, and more.',
  keywords: 'JSON formatter, JSON validator, JSON beautifier, JSON tools, online JSON editor',
  metadataBase: new URL('https://json-academy.vercel.app'),
  openGraph: {
    title: 'JSON Academy – JSON Formatter',
    description: 'Free, fast, client-side JSON formatter and validator for developers.',
    type: 'website',
    url: 'https://json-academy.vercel.app',
    siteName: 'JSON Academy',
  },
  twitter: { card: 'summary', title: 'JSON Academy', description: 'Free JSON formatter & validator.' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%2318181b'/><text x='16' y='22' text-anchor='middle' font-family='monospace' font-size='14' font-weight='700' fill='white'>{}</text></svg>" />
      </head>
      <body>
        {children}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('js',new Date());
          gtag('config','${GA_ID}',{page_path:window.location.pathname});
        `}</Script>
      </body>
    </html>
  )
}
