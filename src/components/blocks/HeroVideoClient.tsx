'use client'

import React, { useState, useSyncExternalStore } from 'react'

const WIDE = '(min-width: 768px)'
const REDUCE = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(WIDE), window.matchMedia(REDUCE)]
  queries.forEach((q) => q.addEventListener('change', onChange))
  return () => queries.forEach((q) => q.removeEventListener('change', onChange))
}

/** Video only on wider screens, without a reduced-motion or data-saver preference. */
function shouldPlay(): boolean {
  const saveData =
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
  return window.matchMedia(WIDE).matches && !window.matchMedia(REDUCE).matches && !saveData
}

/**
 * Background video layered over the hero photo. The photo stays the first thing painted (fast
 * LCP); the video is fetched only when `shouldPlay()` and fades in once it is actually playing.
 */
export function HeroVideoClient({ src, type }: { src: string; type: string }) {
  const enabled = useSyncExternalStore(subscribe, shouldPlay, () => false)
  const [playing, setPlaying] = useState(false)
  if (!enabled) return null
  return (
    <video
      className={[
        'absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none',
        playing ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onEmptied={() => setPlaying(false)}
    >
      <source src={src} type={type} />
    </video>
  )
}
