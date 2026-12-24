import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { mediaSrc } from '@/lib/url'
import type { HeroBlock as HeroBlockType } from '@/payload-types'
import { PageBanner } from '@/components/ui/PageBanner'
import { HeroSliderClient } from './HeroSliderClient'
import { HeroVideoClient } from './HeroVideoClient'
import type { BlockProps } from './types'

type CTA = HeroBlockType['primaryCta']

type SlideProps = {
  eyebrow?: string | null
  heading: string
  headingTag: 'h1' | 'h2'
  intro?: string | null
  media?: HeroBlockType['media']
  video?: HeroBlockType['video']
  videoPhone?: HeroBlockType['videoPhone']
  primaryCta?: CTA
  secondaryCta?: CTA
  priority: boolean
  reserveControls?: boolean
}

/**
 * Full-bleed slide: campaign photo under a dark overlay, white headline and
 * a green pill call to action. Left-aligned by default; centred when the block asks for it.
 */
function FullBleedSlide({
  eyebrow,
  heading,
  headingTag: Heading,
  intro,
  media,
  video,
  videoPhone,
  primaryCta,
  secondaryCta,
  priority,
  reserveControls,
  centred,
}: SlideProps & { centred?: boolean }) {
  const asVideo = (v: unknown) =>
    isMediaDoc(v) && v.mimeType?.startsWith('video/') && v.url ? v : null
  const videoDoc = asVideo(video)
  const phoneDoc = asVideo(videoPhone)
  return (
    <div className="on-dark relative isolate flex h-full min-h-[34rem] flex-col overflow-hidden bg-night text-white sm:min-h-[min(88vh,48rem)]">
      <div className="absolute inset-0 -z-20">
        {isMediaDoc(media) ? (
          <Media
            media={media}
            fill
            priority={priority}
            sizes="100vw"
            size="hero"
            className="h-full w-full"
          />
        ) : null}
        {videoDoc || phoneDoc ? (
          <HeroVideoClient
            wide={videoDoc ? mediaSrc(videoDoc.url) : null}
            phone={phoneDoc ? mediaSrc(phoneDoc.url) : null}
          />
        ) : null}
      </div>
      <div aria-hidden="true" className="photo-band-overlay absolute inset-0 -z-10" />
      <div
        className={[
          'container-site flex flex-1 flex-col justify-center pt-[calc(4.5rem+2.5rem)]',
          reserveControls ? 'pb-24' : 'pb-16',
          centred ? 'items-center text-center' : 'items-start',
        ].join(' ')}
      >
        <div className={centred ? 'max-w-4xl' : 'max-w-3xl'}>
          {eyebrow ? (
            <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-step--1 font-medium text-white ring-1 ring-white/25">
              {eyebrow}
            </p>
          ) : null}
          <Heading className="text-[clamp(2.4rem,1.6rem+3.4vw,4.25rem)] leading-[1.1] text-white">
            {heading}
          </Heading>
          {intro ? <p className="mt-5 text-step-1 font-medium text-white">{intro}</p> : null}
          <div className={['mt-8 flex flex-wrap gap-3', centred ? 'justify-center' : ''].join(' ')}>
            <CMSLink
              link={primaryCta}
              appearance="primary"
              className="btn-more"
              data-cta-location="hero"
            />
            <CMSLink
              link={secondaryCta}
              appearance="secondary"
              className="text-white"
              data-cta-location="hero"
            />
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

  if (block.variant === 'banner') {
    return (
      <PageBanner
        title={block.heading}
        subtitle={block.intro}
        media={block.media}
        as={Heading}
        crumbs={ctx.crumbs}
        anchorId={block.settings?.anchorId || undefined}
      />
    )
  }

  if (block.variant === 'statement') {
    // A single large line that sets the tone between sections, its link on the same baseline.
    return (
      <header
        id={block.settings?.anchorId || undefined}
        className="bg-white pt-16 pb-6 md:pt-24 md:pb-8"
      >
        <div className="container-site">
          <span aria-hidden="true" className="mb-8 block h-1.5 w-16 bg-route" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <Heading className="max-w-[20ch] text-[clamp(2.2rem,1.3rem+3.4vw,4.4rem)] leading-[1.05] tracking-[-0.02em]">
              {block.heading}
            </Heading>
            <div className="flex flex-wrap gap-x-8 gap-y-3 lg:pb-3">
              <CMSLink
                link={block.primaryCta}
                appearance="text"
                className="btn-more text-step-1 font-semibold"
                data-cta-location="statement"
              />
              <CMSLink
                link={block.secondaryCta}
                appearance="text"
                className="btn-more text-step-1 font-semibold"
                data-cta-location="statement"
              />
            </div>
          </div>
          {block.intro ? (
            <p className="measure mt-6 text-step-1 text-stone">{block.intro}</p>
          ) : null}
        </div>
      </header>
    )
  }

  if (block.variant === 'minimal' || (!hasImage && !hasVideo)) {
    return (
      <header
        id={block.settings?.anchorId || undefined}
        className="bg-white pt-12 pb-10 md:pt-20 md:pb-14"
      >
        <div
          className={['container-site', block.alignment === 'center' ? 'text-center' : ''].join(
            ' ',
          )}
        >
          {block.eyebrow ? (
            <p className="mb-4 text-step-1 font-semibold text-signal-dark">{block.eyebrow}</p>
          ) : null}
          <Heading
            className={['max-w-[22ch]', block.alignment === 'center' ? 'mx-auto' : ''].join(' ')}
          >
            {block.heading}
          </Heading>
          {block.intro ? (
            <p
              className={[
                'measure mt-6 text-step-1 text-stone',
                block.alignment === 'center' ? 'mx-auto' : '',
              ].join(' ')}
            >
              {block.intro}
            </p>
          ) : null}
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

  const extraSlides =
    block.variant === 'slider'
      ? (block.slides ?? []).filter((s) => s.heading && isMediaDoc(s.media))
      : []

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
            videoPhone={block.videoPhone}
            primaryCta={block.primaryCta}
            secondaryCta={block.secondaryCta}
            priority={ctx.isFirst}
            reserveControls
            centred={block.alignment === 'center'}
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
            centred={block.alignment === 'center'}
          />
        ),
      })),
    ]
    return (
      <header id={block.settings?.anchorId || undefined} data-dark-hero>
        <HeroSliderClient
          slides={slides}
          autoplay={block.autoplay !== false}
          intervalSeconds={Math.min(20, Math.max(4, block.interval ?? 7))}
          label="Featured work"
        />
      </header>
    )
  }

  return (
    <header id={block.settings?.anchorId || undefined} data-dark-hero className="bg-night">
      <FullBleedSlide
        centred={block.alignment === 'center'}
        eyebrow={block.eyebrow}
        heading={block.heading}
        headingTag={Heading}
        intro={block.intro}
        media={block.media}
        video={block.video}
        videoPhone={block.videoPhone}
        primaryCta={block.primaryCta}
        secondaryCta={block.secondaryCta}
        priority={ctx.isFirst}
      />
    </header>
  )
}
