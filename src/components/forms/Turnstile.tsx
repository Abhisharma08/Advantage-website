'use client'

import React, { useEffect, useImperativeHandle, useRef } from 'react'

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading: Promise<void> | null = null

/** Loads Cloudflare's script once (allowed by the page CSP through 'strict-dynamic'). */
function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT_SRC
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => {
      loading = null
      reject(new Error('Verification could not load'))
    }
    document.head.appendChild(s)
  })
  return loading
}

export type TurnstileHandle = { token: () => string | null; reset: () => void }

/**
 * Cloudflare Turnstile bot check. Rendered only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set; the
 * server verifies the token when TURNSTILE_SECRET_KEY is set.
 */
export function Turnstile({ ref }: { ref: React.Ref<TurnstileHandle> }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const box = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const token = useRef<string | null>(null)

  useImperativeHandle(ref, () => ({
    token: () => token.current,
    reset: () => {
      token.current = null
      if (widgetId.current) window.turnstile?.reset(widgetId.current)
    },
  }))

  useEffect(() => {
    if (!siteKey || !box.current) return
    let cancelled = false
    loadScript()
      .then(() => {
        if (cancelled || !box.current || !window.turnstile) return
        widgetId.current = window.turnstile.render(box.current, {
          sitekey: siteKey,
          callback: (t) => (token.current = t),
          'expired-callback': () => (token.current = null),
          'error-callback': () => (token.current = null),
        })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
      widgetId.current = null
    }
  }, [siteKey])

  if (!siteKey) return null
  return <div ref={box} className="mt-4 min-h-[65px]" />
}
