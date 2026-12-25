import type { Metadata, Viewport } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { headers } from 'next/headers'
import React from 'react'

import { Analytics } from '@/components/analytics/Analytics'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { LivePreviewListener } from '@/components/preview/LivePreviewListener'
import { getGlobal, isDraftMode } from '@/lib/cms/queries'
import { indexingAllowed } from '@/lib/seo/metadata'
import { getServerSideURL, mediaSrc } from '@/lib/url'
import './globals.css'

// Instrument Sans (variable): a crisp, quiet grotesque that stays legible at small sizes and lets
// the campaign imagery do the talking. Semibold headings, regular reading text; one font file.
const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const [seo, site] = await Promise.all([getGlobal('seo-settings'), getGlobal('site-settings')])
  const favicon =
    typeof site.favicon === 'object' && site.favicon?.url ? mediaSrc(site.favicon.url) : undefined
  return {
    metadataBase: new URL(getServerSideURL()),
    title: { default: seo.defaultTitle || site.siteName, template: `%s` },
    description: seo.defaultDescription || undefined,
    robots: indexingAllowed(seo) ? undefined : { index: false, follow: false },
    verification: seo.googleSiteVerification ? { google: seo.googleSiteVerification } : undefined,
    icons: favicon ? { icon: favicon } : undefined,
  }
}

export const viewport: Viewport = { themeColor: '#1a1a1a', width: 'device-width', initialScale: 1 }

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [seo, draft, nonce] = await Promise.all([
    getGlobal('seo-settings'),
    isDraftMode(),
    headers().then((h) => h.get('x-nonce') ?? undefined),
  ])
  return (
    <html lang="en-IN" className={instrumentSans.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[var(--radius-sm)] focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        {draft ? (
          <div className="fixed inset-x-0 bottom-0 z-[70] bg-signal-tint px-4 py-2 text-center text-step--1 font-semibold text-ink shadow">
            Preview mode — you are viewing unpublished changes.{' '}
            {/* Route handler (clears the draft cookie), so a full navigation is required. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/next/exit-preview" className="underline">
              Exit preview
            </a>
            <LivePreviewListener serverURL={getServerSideURL()} />
          </div>
        ) : null}
        <Header />
        <main id="main" tabIndex={-1} className="site-main outline-none">
          {children}
        </main>
        <Footer />
        {!draft ? (
          <Analytics
            mode={(seo.analyticsMode ?? 'none') as 'none' | 'gtm' | 'ga4'}
            gtmId={seo.gtmId}
            ga4Id={seo.ga4Id}
            requireConsent={seo.requireConsent !== false}
            nonce={nonce}
          />
        ) : null}
      </body>
    </html>
  )
}
