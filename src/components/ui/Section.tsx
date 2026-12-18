import React from 'react'

import type { SectionSettings } from '@/payload-types'

const BG: Record<string, string> = {
  default: 'bg-white',
  muted: 'bg-paper',
  brand: 'bg-signal-tint',
  dark: 'bg-[#161d2b] text-white on-dark',
}
const SPACE: Record<string, string> = {
  compact: 'py-10 md:py-12',
  default: 'py-14 md:py-20',
  spacious: 'py-20 md:py-28',
}

export function Section({
  settings,
  children,
  className,
  as: Tag = 'section',
  labelledBy,
}: {
  settings?: SectionSettings | null
  children: React.ReactNode
  className?: string
  as?: 'section' | 'div'
  labelledBy?: string
}) {
  const bg = BG[settings?.background ?? 'default'] ?? BG.default
  const space = SPACE[settings?.spacing ?? 'default'] ?? SPACE.default
  return (
    <Tag
      id={settings?.anchorId || undefined}
      className={[bg, space, className].filter(Boolean).join(' ')}
      aria-labelledby={labelledBy}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  id,
  heading,
  intro,
  className,
  align = 'center',
  eyebrow,
}: {
  id?: string
  heading?: string | null
  intro?: string | null
  className?: string
  align?: 'center' | 'left'
  eyebrow?: string | null
}) {
  if (!heading && !intro) return null
  return (
    // centred navy heading with an optional green label and intro.
    <div
      className={[
        'mb-10 md:mb-12',
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      {heading ? <h2 id={id}>{heading}</h2> : null}
      {intro ? (
        <p className={['section-intro', align === 'center' ? 'mx-auto' : ''].join(' ')}>{intro}</p>
      ) : null}
    </div>
  )
}
