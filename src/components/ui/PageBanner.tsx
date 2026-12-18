import React from 'react'

import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { isMediaDoc, Media } from './Media'

/**
 * Inner-page title band: wide campaign photo behind a dark overlay with a
 * centred white title and subtitle. Marked data-dark-hero so the header sits transparently over it.
 */
export function PageBanner({
  title,
  subtitle,
  media,
  crumbs,
  children,
  as: Heading = 'h1',
  anchorId,
}: {
  title: string
  subtitle?: string | null
  media?: unknown
  crumbs?: Crumb[]
  children?: React.ReactNode
  as?: 'h1' | 'h2'
  anchorId?: string
}) {
  return (
    <header
      id={anchorId}
      data-dark-hero
      className="on-dark relative isolate overflow-hidden bg-night text-white"
    >
      {isMediaDoc(media) ? (
        <div className="absolute inset-0 -z-20">
          {/* Decorative background photo: the title carries the meaning. */}
          <Media
            media={media as never}
            fill
            priority
            sizes="100vw"
            size="hero"
            className="h-full w-full"
            alt=""
          />
        </div>
      ) : null}
      <div aria-hidden="true" className="photo-band-overlay absolute inset-0 -z-10" />
      <div className="container-site flex min-h-[22rem] flex-col items-center justify-center pt-[calc(4.5rem+3.5rem)] pb-14 text-center md:min-h-[26rem] md:pb-16">
        <Heading className="max-w-4xl text-white">{title}</Heading>
        {subtitle ? (
          <p className="mt-4 max-w-3xl text-step-1 font-medium text-white">{subtitle}</p>
        ) : null}
        {children}
        {crumbs && crumbs.length > 1 ? (
          <div className="mt-6 text-white [&_a]:text-white/85 [&_li]:text-white/85 [&_[aria-current]]:text-white">
            <Breadcrumbs items={crumbs} />
          </div>
        ) : null}
      </div>
    </header>
  )
}
