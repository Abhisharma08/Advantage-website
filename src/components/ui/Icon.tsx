import React from 'react'

import { ICONS, type IconName } from '@/blocks/icons'

export function Icon({ name, className = 'h-6 w-6' }: { name?: string | null; className?: string }) {
  if (!name || !(name in ICONS)) return null
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={ICONS[name as IconName]} />
    </svg>
  )
}
