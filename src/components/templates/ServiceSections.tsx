import Link from 'next/link'
import React from 'react'

import type { Media as MediaDoc, Service } from '@/payload-types'
import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs'
import { ServiceTile } from '@/components/ui/Cards'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { RichText } from '@/components/ui/RichText'
import { mediaSrc } from '@/lib/url'

/**
 * Service hero — the “placement frame”: copy on solid navy at the left, the real campaign photo
 * (or clip) bleeding to the right edge, uncovered, with a green placement bar. The proof of work
 * is the hero instead of a darkened background.
 */
export function ServiceHero({
  title,
  summary,
  media,
  crumbs,
  phone,
  phoneDisplay,
}: {
  title: string
  summary?: string | null
  media?: unknown
  crumbs: Crumb[]
  phone?: string | null
  phoneDisplay?: string | null
}) {
  const doc = isMediaDoc(media) ? (media as MediaDoc) : null
  const isVideo = doc?.mimeType?.startsWith('video/')
  return (
    <header
      data-dark-hero
      className="on-dark relative isolate overflow-hidden bg-ink text-white lg:grid lg:min-h-[38rem] lg:grid-cols-2"
    >
      <div className="container-site flex flex-col justify-center pt-[calc(4.5rem+2.5rem)] pb-12 lg:max-w-none lg:pt-[calc(4.5rem+3rem)] lg:pr-14 lg:pb-16 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-82rem)/2+3rem))]">
        <div className="text-white [&_a]:text-white/80 [&_li]:text-white/70 [&_[aria-current]]:text-white">
          <Breadcrumbs items={crumbs} />
        </div>
        <h1 className="mt-6 max-w-[22ch] text-balance text-[clamp(1.9rem,1.3rem+1.7vw,3rem)] leading-[1.1] tracking-[-0.01em] text-white">
          {title}
        </h1>
        {summary ? (
          <p className="mt-5 max-w-[44ch] text-step-1 leading-relaxed text-white/85">{summary}</p>
        ) : null}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#enquiry" className="btn btn-primary btn-more" data-cta-location="service-hero">
            Request a quote
          </a>
          {phone ? (
            <a
              href={`tel:${phone}`}
              className="btn btn-secondary border-white/40 text-white hover:border-white"
              data-track="click_to_call"
              data-cta-location="service-hero"
            >
              Call {phoneDisplay ?? phone}
            </a>
          ) : null}
        </div>
      </div>
      {doc ? (
        <div className="relative h-[17rem] sm:h-[24rem] lg:h-auto">
          {isVideo ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={doc.alt || title}
            >
              <source src={mediaSrc(doc.url)} type={doc.mimeType ?? undefined} />
            </video>
          ) : (
            <div className="absolute inset-0">
              <Media
                media={doc}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                size="feature"
                className="h-full w-full"
              />
            </div>
          )}
          {/* Keeps the white header legible over bright photos (desktop, where the header overlaps). */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-night/70 to-transparent lg:block"
          />
          {/* Placement bar: the frame's one accent. */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-2 w-1/3 bg-route lg:h-1/2 lg:w-2"
          />
        </div>
      ) : null}
    </header>
  )
}

type TextImage = { heading?: string | null; body?: unknown }

/** First text section as a typographic overview: heading at left, larger lead paragraph at right. */
export function ServiceOverview({ block }: { block: TextImage }) {
  const id = 'service-overview'
  return (
    <section aria-labelledby={block.heading ? id : undefined} className="bg-white py-16 md:py-24">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-14">
        {block.heading ? (
          <h2
            id={id}
            className="text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] leading-tight lg:col-span-5"
          >
            {block.heading}
          </h2>
        ) : null}
        <RichText
          data={block.body as never}
          className="checklist max-w-[64ch] lg:col-span-7 [&_p]:text-body [&_p:first-child]:text-step-1 [&_p:first-child]:leading-relaxed [&_p:first-child]:text-ink"
        />
      </div>
    </section>
  )
}

/** Sibling services as photo tiles; a missing cover falls back to the banner so no tile is blank. */
export function MoreServices({ heading, services }: { heading: string; services: Service[] }) {
  if (!services.length) return null
  return (
    <section aria-labelledby="more-services" className="bg-paper py-16 md:py-24">
      <div className="container-site">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="more-services" className="text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)]">
            {heading}
          </h2>
          <Link href="/services" className="link-text">
            All services
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.id}>
              <ServiceTile service={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
