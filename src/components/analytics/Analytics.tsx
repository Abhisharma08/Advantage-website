'use client'

import Script from 'next/script'
import React, { useEffect, useSyncExternalStore } from 'react'

import { track } from './track'

const CONSENT_KEY = 'adv-analytics-consent'
type Consent = 'granted' | 'denied' | null

// Consent lives in localStorage; expose it as an external store (SSR snapshot: "unknown").
const listeners = new Set<() => void>()
const consentStore = {
  subscribe(cb: () => void) {
    listeners.add(cb)
    window.addEventListener('storage', cb)
    return () => {
      listeners.delete(cb)
      window.removeEventListener('storage', cb)
    }
  },
  get(): Consent | 'unknown' {
    return (window.localStorage.getItem(CONSENT_KEY) as Consent) ?? null
  },
  set(value: 'granted' | 'denied') {
    window.localStorage.setItem(CONSENT_KEY, value)
    listeners.forEach((l) => l())
  },
}

/**
 * Loads exactly one analytics mechanism (GTM *or* GA4), only after consent when required,
 * and forwards declarative click events (data-track) without personal data.
 */
export function Analytics({
  mode,
  gtmId,
  ga4Id,
  requireConsent,
  nonce,
}: {
  mode: 'none' | 'gtm' | 'ga4'
  gtmId?: string | null
  ga4Id?: string | null
  requireConsent: boolean
  /** Per-request CSP nonce for the inline loader snippets. */
  nonce?: string
}) {
  const stored = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.get,
    () => 'unknown' as const,
  )
  const ready = stored !== 'unknown'
  const consent: Consent = stored === 'unknown' ? null : stored

  useEffect(() => {
    // Keep UTM parameters for the session so a later enquiry can be attributed.
    const params = new URLSearchParams(window.location.search)
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
      const v = params.get(k)
      if (v) window.sessionStorage.setItem(k, v.slice(0, 200))
    }
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
      if (!el) return
      track(el.dataset.track!, {
        source_page: window.location.pathname,
        cta_location: el.dataset.ctaLocation,
      })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (mode === 'none') return null
  const allowed = !requireConsent || consent === 'granted'
  const decide = (value: 'granted' | 'denied') => consentStore.set(value)

  return (
    <>
      {allowed && mode === 'gtm' && gtmId ? (
        <Script id="gtm" strategy="afterInteractive" nonce={nonce}>
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
        </Script>
      ) : null}
      {allowed && mode === 'ga4' && ga4Id ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`}
            strategy="afterInteractive"
            nonce={nonce}
          />
          <Script id="ga4" strategy="afterInteractive" nonce={nonce}>
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(ga4Id)},{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {ready && requireConsent && consent === null ? (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-[var(--radius-md)] border border-rule bg-white p-5 shadow-[0_16px_40px_-16px_rgba(27,42,34,0.45)]"
        >
          <p>
            We use analytics cookies to understand which pages are useful. Nothing is loaded until
            you choose.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary" onClick={() => decide('granted')}>
              Allow analytics
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => decide('denied')}>
              Decline
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
