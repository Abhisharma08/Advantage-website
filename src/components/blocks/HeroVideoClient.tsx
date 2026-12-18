'use client'

import React, { useState, useSyncExternalStore } from 'react'

const WIDE = '(min-width: 768px)'
const REDUCE = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(WIDE), window.matchMedia(REDUCE)]
  queries.forEach((q) => q.addEventListener('change', onChange))
  return () => queries.forEach((q) => q.removeEventListener('change', onChange))
}

/** 'wide' | 'phone' | 'none' — no video for reduced-motion or data-saver preferences. */
function screen(): 'wide' | 'phone' | 'none' {
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
  if (saveData || window.matchMedia(REDUCE).matches) return 'none'
  return window.matchMedia(WIDE).matches ? 'wide' : 'phone'
}

/**
 * Background video layered over the hero photo. The photo stays the first thing painted (fast
 * LCP); the matching video (desktop or the lighter upright phone version) loads afterwards and
 * fades in once it is actually playing. Screens without a matching video keep the photo.
 */
export function HeroVideoClient({ wide, phone }: { wide: string | null; phone: string | null }) {
  const mode = useSyncExternalStore(subscribe, screen, () => 'none' as const)
  const [playing, setPlaying] = useState<string | null>(null)
  const src = mode === 'wide' ? wide : mode === 'phone' ? phone : null
  if (!src) return null
  return (
    <video
      key={src}
      className={[
        'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none',
        playing === src ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      onPlaying={() => setPlaying(src)}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
