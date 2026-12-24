'use client'

import React, { useState } from 'react'

/** Google Map that loads only when the visitor asks (no third-party request before consent). */
export function MapEmbedClient({ query, title }: { query: string; title: string }) {
  const [show, setShow] = useState(false)
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
  return (
    <div className="relative mx-auto aspect-[16/7] w-full overflow-hidden rounded-[var(--radius-md)] bg-paper ring-1 ring-rule">
      {show ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-10 w-10 text-route"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="btn btn-secondary text-ink"
          >
            Show map
          </button>
          <p className="max-w-sm text-step--1 text-stone">
            The map is provided by Google, which may set cookies.
          </p>
        </div>
      )}
    </div>
  )
}
