'use client'

import React, { useEffect, useState, useSyncExternalStore } from 'react'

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
 * LCP); the matching video (desktop or the lighter upright phone version) starts downloading only
 * after the page has loaded and the browser is idle, so it never competes with the photo, fonts or
 * scripts, and fades in once it is actually playing. Screens without a matching video keep the photo.
 */
function useAfterLoad(): boolean {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let idle: number | undefined
    const go = () => {
      const ric = window.requestIdleCallback
      idle = ric
        ? ric(() => setReady(true), { timeout: 2000 })
        : window.setTimeout(() => setReady(true), 200)
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => {
      window.removeEventListener('load', go)
      if (idle !== undefined) (window.cancelIdleCallback ?? window.clearTimeout)(idle)
    }
  }, [])
  return ready
}

export function HeroVideoClient({ wide, phone }: { wide: string | null; phone: string | null }) {
  const mode = useSyncExternalStore(subscribe, screen, () => 'none' as const)
  const [playing, setPlaying] = useState<string | null>(null)
  const ready = useAfterLoad()
  const src = mode === 'wide' ? wide : mode === 'phone' ? phone : null
  if (!src || !ready) return null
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
