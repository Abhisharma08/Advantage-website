'use client'

import React, { useState } from 'react'

/**
 * Client logos moving slowly in an endless row. The list is rendered twice; the track slides by
 * exactly one copy, so the loop has no seam. It pauses on hover and keyboard focus, and the
 * Pause button stops it for good (WCAG 2.2.2). With reduced motion it is a still, wrapped wall.
 */
export function LogoMarqueeClient({
  label,
  count,
  children,
}: {
  label: string
  count: number
  children: React.ReactNode
}) {
  const [paused, setPaused] = useState(false)
  // About 3 seconds per logo keeps the speed similar whatever the number of logos.
  const duration = `${Math.max(20, count * 3)}s`
  return (
    <div>
      <div
        className="marquee border-t border-rule pt-10"
        data-paused={paused ? 'true' : undefined}
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        <div className="marquee-track">
          <ul className="marquee-list" aria-label={label}>
            {children}
          </ul>
          <ul className="marquee-list marquee-dup" aria-hidden="true">
            {children}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="marquee-toggle mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-step--1 font-medium text-ink hover:border-signal"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
          {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2h3v12H4zM9 2h3v12H9z" />}
        </svg>
        {paused ? 'Play logos' : 'Pause logos'}
      </button>
    </div>
  )
}
