import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc, Media } from '@/components/ui/Media'
import type { BlockProps } from './types'
import { mediaSrc } from '@/lib/url'

/**
 * Hero: the headline sits on a solid signal-green placard — a nod to a hoarding panel —
 * over real campaign photography. Text-only variant for utility pages.
 */
export function HeroBlock({ block, ctx }: BlockProps<'hero'>) {
  const Heading = block.useAsPageHeading ? 'h1' : 'h2'
  const video = isMediaDoc(block.video) && block.video.mimeType?.startsWith('video/') ? block.video : null
  const hasImage = isMediaDoc(block.media)
  const ctas = (
    <div className="mt-8 flex flex-wrap gap-3">
      <CMSLink link={block.primaryCta} appearance="primary" className="!bg-white !text-signal-dark hover:!bg-paper" data-cta-location="hero" />
      <CMSLink link={block.secondaryCta} appearance="secondary" data-cta-location="hero" />
    </div>
  )

  if (block.variant === 'minimal' || (!hasImage && !video)) {
    return (
      <header id={block.settings?.anchorId || undefined} className="bg-white pt-12 pb-10 md:pt-20 md:pb-14">
        <div className={['container-site', block.alignment === 'center' ? 'text-center' : ''].join(' ')}>
          {block.eyebrow ? <p className="mb-4 text-step-1 font-semibold text-signal-dark">{block.eyebrow}</p> : null}
          <Heading className={['max-w-[22ch]', block.alignment === 'center' ? 'mx-auto' : ''].join(' ')}>{block.heading}</Heading>
          {block.intro ? <p className={['measure mt-6 text-step-1 text-stone', block.alignment === 'center' ? 'mx-auto' : ''].join(' ')}>{block.intro}</p> : null}
          <div className={block.alignment === 'center' ? 'flex justify-center' : ''}>
            <div className="mt-8 flex flex-wrap gap-3">
              <CMSLink link={block.primaryCta} appearance="primary" data-cta-location="hero" />
              <CMSLink link={block.secondaryCta} appearance="secondary" data-cta-location="hero" />
            </div>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header id={block.settings?.anchorId || undefined} className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        {video ? (
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={isMediaDoc(block.media) ? mediaSrc(block.media.sizes?.hero?.url ?? block.media.url) || undefined : undefined}
            aria-hidden="true"
          >
            <source src={mediaSrc(video.url)} type={video.mimeType ?? 'video/mp4'} />
          </video>
        ) : null}
        {hasImage ? (
          <Media media={block.media} fill priority={ctx.isFirst} sizes="100vw" size="hero" className={['h-full w-full', video ? 'hidden motion-reduce:block' : ''].join(' ')} />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
      </div>
      <div className="container-site flex min-h-[min(78vh,46rem)] items-end pt-36 pb-10 md:pb-16">
        <div className="max-w-2xl bg-signal p-7 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] md:p-10">
          <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
          {block.eyebrow ? <p className="mb-3 font-semibold text-white/85">{block.eyebrow}</p> : null}
          <Heading className="text-white">{block.heading}</Heading>
          {block.intro ? <p className="mt-5 text-step-1 text-white/90">{block.intro}</p> : null}
          <div className="[&_.btn-secondary]:text-white">{ctas}</div>
        </div>
      </div>
    </header>
  )
}
