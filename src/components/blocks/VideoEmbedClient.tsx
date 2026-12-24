'use client'

import Image from 'next/image'
import React, { useState } from 'react'

function embedUrl(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.host === 'youtu.be')
      return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1`
    if (u.host.endsWith('youtube.com')) {
      const id = u.searchParams.get('v') ?? u.pathname.split('/').pop()
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : null
    }
    if (u.host.endsWith('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop()
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1` : null
    }
  } catch {
    return null
  }
  return null
}

/** Third-party embeds load only after the visitor chooses to play (no tracking before consent). */
export function VideoEmbedClient({
  url,
  title,
  posterUrl,
}: {
  url: string
  title: string
  posterUrl?: string | null
}) {
  const [active, setActive] = useState(false)
  const src = embedUrl(url)
  if (!src) return null
  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--radius-sm)] bg-ink">
      {active ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white"
        >
          {posterUrl ? (
            <Image
              src={posterUrl}
              alt=""
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover opacity-60"
            />
          ) : null}
          <span
            className="relative grid h-16 w-16 place-items-center rounded-full bg-signal group-hover:bg-signal-dark"
            aria-hidden="true"
          >
            ▶
          </span>
          <span className="relative font-semibold">Play video: {title}</span>
          <span className="relative max-w-sm text-center text-step--1 text-white/80">
            Plays from an external provider, which may set cookies.
          </span>
        </button>
      )}
    </div>
  )
}
