import Image from 'next/image'
import React from 'react'

import type { Media as MediaDoc } from '@/payload-types'
import { mediaSrc } from '@/lib/url'

type Props = {
  media: number | MediaDoc | null | undefined
  sizes?: string
  priority?: boolean
  className?: string
  imgClassName?: string
  fill?: boolean
  size?: 'thumbnail' | 'card' | 'feature' | 'hero'
  alt?: string
}

export function isMediaDoc(m: unknown): m is MediaDoc {
  return typeof m === 'object' && m !== null && 'url' in m
}

/** Responsive, dimension-reserving image from the media library. Uses focal point for cropping. */
/**
 * Above-the-fold (LCP) images load eagerly at high fetch priority; Next.js 16 deprecates
 * `priority`, and its docs recommend fetchPriority over preload for the hero image.
 */
function loadHints(priority?: boolean) {
  return priority ? ({ loading: 'eager', fetchPriority: 'high' } as const) : {}
}

export function Media({
  media,
  sizes = '100vw',
  priority,
  className,
  imgClassName,
  fill,
  alt,
  size,
}: Props) {
  if (!isMediaDoc(media) || !media.url) return null
  const variant = size ? media.sizes?.[size] : undefined
  const src = mediaSrc((variant?.url ?? media.url) as string)
  const width = (variant?.width ?? media.width) as number | undefined
  const height = (variant?.height ?? media.height) as number | undefined
  const altText = alt ?? (media.decorative ? '' : (media.alt ?? ''))
  const objectPosition =
    typeof media.focalX === 'number' && typeof media.focalY === 'number'
      ? `${media.focalX}% ${media.focalY}%`
      : undefined

  if (media.mimeType?.startsWith('video/')) return null
  if (fill || !width || !height) {
    return (
      <span className={['relative block overflow-hidden', className].filter(Boolean).join(' ')}>
        <Image
          src={src}
          alt={altText}
          fill
          sizes={sizes}
          {...loadHints(priority)}
          className={['object-cover', imgClassName].filter(Boolean).join(' ')}
          style={{ objectPosition }}
        />
      </span>
    )
  }
  return (
    <Image
      src={src}
      alt={altText}
      width={width}
      height={height}
      sizes={sizes}
      {...loadHints(priority)}
      className={[imgClassName, className].filter(Boolean).join(' ')}
      style={{ objectPosition }}
    />
  )
}
