import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { mediaSrc } from '@/lib/url'
import type { HeroBlock as HeroBlockType } from '@/payload-types'
import { HeroSliderClient } from './HeroSliderClient'
import type { BlockProps } from './types'

type CTA = HeroBlockType['primaryCta']

type SlideProps = {
  eyebrow?: string | null
  heading: string
  headingTag: 'h1' | 'h2'
  intro?: string | null
  media?: HeroBlockType['media']
  video?: HeroBlockType['video']
  primaryCta?: CTA
  secondaryCta?: CTA
  priority: boolean
  reserveControls?: boolean
}

/**
 * Full-bleed slide: the headline sits on a solid signal-green placard — a nod to a hoarding
 * panel — over real campaign photography. On small screens the photo stacks above the placard.
 */
function FullBleedSlide({ eyebrow, heading, headingTag: Heading, intro, media, video, primaryCta, secondaryCta, priority, reserveControls }: SlideProps) {
  const videoDoc = isMediaDoc(video) && video.mimeType?.startsWith('video/') ? video : null
  return (
    // h-full + flex column: every slide fills the shared grid cell (no gaps under shorter slides).
    <div className="relative isolate flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full shrink-0 sm:absolute sm:inset-0 sm:-z-10 sm:aspect-auto">
        {videoDoc ? (
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={isMediaDoc(media) ? mediaSrc(media.sizes?.hero?.url ?? media.url) || undefined : undefined}
            aria-hidden="true"
          >
            <source src={mediaSrc(videoDoc.url)} type={videoDoc.mimeType ?? 'video/mp4'} />
          </video>
        ) : null}
        {isMediaDoc(media) ? (
          <Media media={media} fill priority={priority} sizes="100vw" size="hero" className={['h-full w-full', videoDoc ? 'hidden motion-reduce:block' : ''].join(' ')} />
        ) : null}
        <div className="absolute inset-0 hidden bg-gradient-to-t from-ink/70 via-ink/20 to-transparent sm:block" />
      </div>
      <div
        className={[
          'flex w-full flex-1 items-stretch sm:mx-auto sm:min-h-[min(78vh,46rem)] sm:max-w-[82rem] sm:items-end sm:px-[clamp(1.25rem,4vw,3rem)] sm:pt-36',
          reserveControls ? 'sm:pb-24' : 'sm:pb-12 md:pb-16',
        ].join(' ')}
      >
        <div className="w-full bg-signal px-5 pt-7 pb-8 text-white sm:max-w-2xl sm:p-10">
          <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
          {eyebrow ? <p className="mb-3 font-semibold text-white">{eyebrow}</p> : null}
          <Heading className="text-white">{heading}</Heading>
          {intro ? <p className="mt-5 text-step-1 text-white">{intro}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3 [&_.btn-secondary]:text-white">
            <CMSLink link={primaryCta} appearance="primary" className="!bg-white !text-signal-dark hover:!bg-paper" data-cta-location="hero" />
            <CMSLink link={secondaryCta} appearance="secondary" data-cta-location="hero" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function HeroBlock({ block, ctx }: BlockProps<'hero'>) {
  const Heading = block.useAsPageHeading ? 'h1' : 'h2'
  const hasImage = isMediaDoc(block.media)
  const hasVideo = isMediaDoc(block.video)

  if (block.variant === 'minimal' || (!hasImage && !hasVideo)) {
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

  const extraSlides = block.variant === 'slider' ? (block.slides ?? []).filter((s) => s.heading && isMediaDoc(s.media)) : []

  if (extraSlides.length) {
    // Slide 1 is the block's own fields and carries the page heading; later slides use h2.
    const slides = [
      {
        label: block.heading,
        node: (
          <FullBleedSlide
            eyebrow={block.eyebrow}
            heading={block.heading}
            headingTag={Heading}
            intro={block.intro}
            media={block.media}
            video={block.video}
            primaryCta={block.primaryCta}
            secondaryCta={block.secondaryCta}
            priority={ctx.isFirst}
            reserveControls
          />
        ),
      },
      ...extraSlides.map((s) => ({
        label: s.eyebrow || s.heading,
        node: (
          <FullBleedSlide
            eyebrow={s.eyebrow}
            heading={s.heading}
            headingTag="h2"
            intro={s.intro}
            media={s.media}
            primaryCta={s.primaryCta}
            secondaryCta={s.secondaryCta}
            priority={false}
            reserveControls
          />
        ),
      })),
    ]
    return (
      <header id={block.settings?.anchorId || undefined}>
        <HeroSliderClient slides={slides} autoplay={block.autoplay !== false} intervalSeconds={Math.min(20, Math.max(4, block.interval ?? 7))} label="Featured work" />
      </header>
    )
  }

  return (
    <header id={block.settings?.anchorId || undefined} className="bg-ink">
      <FullBleedSlide
        eyebrow={block.eyebrow}
        heading={block.heading}
        headingTag={Heading}
        intro={block.intro}
        media={block.media}
        video={block.video}
        primaryCta={block.primaryCta}
        secondaryCta={block.secondaryCta}
        priority={ctx.isFirst}
      />
    </header>
  )
}
