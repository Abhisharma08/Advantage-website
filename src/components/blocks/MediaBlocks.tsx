import React from 'react'

import { isMediaDoc, Media } from '@/components/ui/Media'
import { Section, SplitHeading } from '@/components/ui/Section'
import { LogoMarqueeClient } from './LogoMarqueeClient'
import { listClients } from '@/lib/cms/queries'
import { slugify } from '@/lib/routing/normalize'
import { mediaSrc } from '@/lib/url'
import { GalleryClient, type GalleryItem } from './GalleryClient'
import type { BlockProps } from './types'
import { VideoEmbedClient } from './VideoEmbedClient'

export function GalleryBlock({ block }: BlockProps<'gallery'>) {
  const items: GalleryItem[] = (block.images ?? [])
    .map((img): GalleryItem | null => {
      const m = img.media
      if (!isMediaDoc(m) || !m.url || !m.width || !m.height) return null
      const thumb = mediaSrc(m.sizes?.card?.url ?? m.url)
      return {
        src: mediaSrc(m.sizes?.feature?.url ?? m.url),
        thumb,
        width: m.sizes?.card?.width ?? m.width,
        height: m.sizes?.card?.height ?? m.height,
        alt: m.decorative ? '' : (m.alt ?? ''),
        caption: img.caption ?? m.caption ?? null,
      }
    })
    .filter((x): x is GalleryItem => x !== null)
  if (!items.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SplitHeading id={id} heading={block.heading} intro={block.intro} />
        <GalleryClient
          items={items}
          initialCount={block.initialCount ?? 12}
          lightbox={block.lightbox !== false}
          masonry={block.variant === 'masonry'}
        />
      </div>
    </Section>
  )
}

export async function LogoCloudBlock({ block }: BlockProps<'logoCloud'>) {
  const ids =
    block.mode === 'manual'
      ? (block.clients ?? []).map((c) => (typeof c === 'object' ? c.id : c))
      : []
  // Access control returns only approved clients to the public.
  const clients = await listClients({
    featuredOnly: block.mode === 'featured',
    ids,
    limit: block.limit ?? 30,
  })
  const withLogos = clients.filter((c) => isMediaDoc(c.logo))
  if (!withLogos.length) return null
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SplitHeading id={id} heading={block.heading} intro={block.intro} />
        {block.display === 'marquee' ? (
          <LogoMarqueeClient label={block.heading ?? 'Clients'} count={withLogos.length}>
            {withLogos.map((c) => (
              <li
                key={c.id}
                className="flex h-16 shrink-0 items-center justify-center px-6 md:px-10"
              >
                <Media
                  media={c.logo}
                  sizes="160px"
                  size="thumbnail"
                  alt={c.name}
                  imgClassName="h-auto max-h-12 w-auto max-w-[8.5rem] object-contain"
                />
              </li>
            ))}
          </LogoMarqueeClient>
        ) : (
          <ul className="flex flex-wrap justify-center gap-y-10 border-t border-rule pt-10">
            {withLogos.map((c) => (
              <li
                key={c.id}
                className="flex h-16 w-1/3 items-center justify-center px-3 sm:w-1/5 md:px-6"
              >
                <Media
                  media={c.logo}
                  sizes="160px"
                  size="thumbnail"
                  alt={c.name}
                  imgClassName="h-auto max-h-12 w-auto max-w-[8.5rem] object-contain"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

export function VideoBlock({ block }: BlockProps<'videoEmbed'>) {
  const poster = isMediaDoc(block.poster)
    ? mediaSrc(block.poster.sizes?.feature?.url ?? block.poster.url)
    : null
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        {block.heading ? <h2 className="mb-8 text-step-3">{block.heading}</h2> : null}
        <figure className="max-w-5xl">
          {block.source === 'embed' && block.url ? (
            <VideoEmbedClient url={block.url} title={block.title} posterUrl={poster} />
          ) : isMediaDoc(block.video) && block.video.url ? (
            <video
              controls
              preload="none"
              poster={poster ?? undefined}
              className="aspect-video w-full rounded-[var(--radius-sm)] bg-ink"
              aria-label={block.title}
            >
              <source src={mediaSrc(block.video.url)} type={block.video.mimeType ?? 'video/mp4'} />
            </video>
          ) : null}
          {block.caption ? (
            <figcaption className="mt-2 text-step--1 text-stone">{block.caption}</figcaption>
          ) : null}
        </figure>
      </div>
    </Section>
  )
}

export function DownloadCardBlock({ block }: BlockProps<'downloadCard'>) {
  if (!isMediaDoc(block.file) || !block.file.url) return null
  const sizeMb = block.file.filesize ? `${(block.file.filesize / 1024 / 1024).toFixed(1)} MB` : null
  const kind =
    block.file.mimeType === 'application/pdf'
      ? 'PDF'
      : (block.file.mimeType?.split('/')[1]?.toUpperCase() ?? 'File')
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        <div className="flex flex-col gap-6 border-l-4 border-signal bg-white p-8 md:flex-row md:items-center md:justify-between">
          <div className="measure">
            <h2 className="text-step-2">{block.title}</h2>
            {block.summary ? <p className="mt-2 text-stone">{block.summary}</p> : null}
          </div>
          <a
            href={mediaSrc(block.file.url)}
            className="btn btn-primary shrink-0"
            download
            data-track="download_profile"
          >
            {block.ctaLabel || 'Download'} ({[kind, sizeMb].filter(Boolean).join(', ')})
          </a>
        </div>
      </div>
    </Section>
  )
}
