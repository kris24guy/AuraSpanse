import type { Metadata } from 'next'
import Script from 'next/script'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://auraspanse.onrender.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'AuraSpanse — Your Personal Aurascope',
    template: '%s · AuraSpanse',
  },
  description:
    'Discover your personalized Aurascope: a 374-point emotional color spectrum blended from your zodiac traits, lived time, and birthstone. For entertainment and personal reflection.',
  keywords: [
    'aurascope',
    'aura colors',
    'emotional colors',
    'birthstone colors',
    'zodiac colors',
    'aura spectrum',
  ],
  openGraph: {
    type: 'website',
    siteName: 'AuraSpanse',
    title: 'AuraSpanse — Your Personal Aurascope',
    description:
      'A 374-point emotional color spectrum personalized from your birthdate, zodiac, and birthstone.',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AuraSpanse — Your Personal Aurascope',
    description:
      'A 374-point emotional color spectrum personalized from your birthdate, zodiac, and birthstone.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

// Optional analytics — enabled only when the matching env var is set.
// Microsoft Clarity (session recordings / heatmaps): NEXT_PUBLIC_CLARITY_PROJECT_ID
// Google Analytics 4: NEXT_PUBLIC_GA_MEASUREMENT_ID
// Nothing loads (and no consent banner is needed) until you set a variable.
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'sans-serif',
          background: 'black',
        }}
      >
        {children}
        <footer
          style={{
            background: '#05030a',
            color: 'rgba(255,255,255,0.58)',
            padding: '28px 20px 36px',
            textAlign: 'center',
            fontSize: '0.82rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p style={{ margin: '0 0 12px' }}>AuraSpanse and Auracle are for entertainment and personal reflection only.</p>
          <nav style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href="/aura-guide" style={{ color: 'rgba(255,255,255,0.72)' }}>Aura Guide</a>
            <a href="/privacy" style={{ color: 'rgba(255,255,255,0.72)' }}>Privacy</a>
            <a href="/terms" style={{ color: 'rgba(255,255,255,0.72)' }}>Terms</a>
            <a href="/disclaimer" style={{ color: 'rgba(255,255,255,0.72)' }}>Disclaimer</a>
            <a href="/cookies" style={{ color: 'rgba(255,255,255,0.72)' }}>Cookies</a>
          </nav>
        </footer>
        {CLARITY_PROJECT_ID ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`}
          </Script>
        ) : null}
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  )
}
