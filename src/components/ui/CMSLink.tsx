import Link from 'next/link'
import React from 'react'

import type { ButtonLink, CMSLink as CMSLinkType } from '@/payload-types'
import { encodePathForUrl } from '@/lib/routing/normalize'

type LinkLike = Partial<CMSLinkType> & { appearance?: ButtonLink['appearance'] }

/** Resolves a CMS link group to an href; returns null when the reference is missing or unpublished. */
export function resolveHref(link: LinkLike | null | undefined): string | null {
  if (!link) return null
  if (link.type === 'custom') return link.url?.trim() || null
  const ref = link.reference
  if (!ref || typeof ref.value !== 'object' || ref.value === null) return null
  const path = (ref.value as { path?: string | null; _status?: string | null }).path
  return path ? encodePathForUrl(path) : null
}

export function isExternal(href: string) {
  return /^https?:\/\//i.test(href)
}

type Props = {
  link: LinkLike | null | undefined
  className?: string
  children?: React.ReactNode
  appearance?: 'primary' | 'secondary' | 'text' | 'plain'
  onClickEvent?: string
  'data-cta-location'?: string
}

export function CMSLink({ link, className, children, appearance, ...rest }: Props) {
  const href = resolveHref(link)
  const label = children ?? link?.label
  if (!href || !label) return null
  const look = appearance ?? link?.appearance ?? 'plain'
  const cls = [look === 'primary' ? 'btn btn-primary' : look === 'secondary' ? 'btn btn-secondary' : look === 'text' ? 'link-text' : '', className]
    .filter(Boolean)
    .join(' ')
  const newTab = Boolean(link?.newTab)
  const trackAttrs: Record<string, string> = {}
  if (href.startsWith('tel:')) trackAttrs['data-track'] = 'click_to_call'
  else if (href.includes('wa.me/')) trackAttrs['data-track'] = 'click_whatsapp'
  else if (href.toLowerCase().endsWith('.pdf')) trackAttrs['data-track'] = 'download_profile'
  if (rest['data-cta-location']) trackAttrs['data-cta-location'] = rest['data-cta-location']

  if (isExternal(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.endsWith('.pdf')) {
    return (
      <a href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...trackAttrs}>
        {label}
        {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})} {...trackAttrs}>
      {label}
    </Link>
  )
}
