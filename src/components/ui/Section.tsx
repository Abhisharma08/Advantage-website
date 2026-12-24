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

/**
 * Section header in two columns: a large left-aligned heading with the placement bar, and the
 * intro (and an optional link) beside it. Stacks on small screens.
 */
export function SplitHeading({
  id,
  heading,
  intro,
  action,
  className,
}: {
  id?: string
  heading?: string | null
  intro?: string | null
  action?: React.ReactNode
  className?: string
}) {
  if (!heading && !intro) return null
  return (
    <div
      className={['mb-10 grid gap-6 md:mb-14 lg:grid-cols-12 lg:items-end lg:gap-12', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="lg:col-span-6">
        <span aria-hidden="true" className="mb-5 block h-1.5 w-12 bg-route" />
        {heading ? (
          <h2
            id={id}
            className="text-[clamp(2rem,1.4rem+2.2vw,3.2rem)] leading-[1.08] tracking-[-0.015em]"
          >
            {heading}
          </h2>
        ) : null}
      </div>
      {intro || action ? (
        <div className="lg:col-span-6 lg:pb-1">
          {intro ? (
            <p className="max-w-[52ch] text-step-1 leading-relaxed text-stone [.on-dark_&]:text-white/80">
              {intro}
            </p>
          ) : null}
          {action ? <div className="mt-5">{action}</div> : null}
        </div>
      ) : null}
    </div>
  )
}
