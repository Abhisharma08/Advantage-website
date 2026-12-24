'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Horizontal strip of large work cards: swipe or scroll natively (scroll snapping), or step with
 * the previous/next buttons, which disable at either end. Each card stays a normal link, so the
 * strip also works with the keyboard and without JavaScript.
 */
export function WorkStripClient({
  label,
  items,
}: {
  label: string
  items: Array<{ key: string; node: React.ReactNode }>
}) {
  const track = useRef<HTMLUListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const amount = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * amount, behavior: reduce ? 'auto' : 'smooth' })
  }

  const button = (dir: 1 | -1, disabled: boolean, name: string) => (
    <button
      type="button"
      onClick={() => step(dir)}
      disabled={disabled}
      aria-label={name}
      aria-controls="work-strip"
      className="grid h-12 w-12 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-route hover:bg-route hover:text-night disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/35 disabled:hover:bg-transparent disabled:hover:text-white motion-reduce:transition-none"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          d={dir === 1 ? 'M7.5 4.5L13 10l-5.5 5.5' : 'M12.5 4.5L7 10l5.5 5.5'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )

  return (
    <div>
      <ul
        id="work-strip"
        ref={track}
        aria-label={label}
        className="-mx-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,3rem)] gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-4 [scrollbar-width:thin]"
      >
        {items.map((i) => (
          <li key={i.key} className="w-[82%] shrink-0 snap-start sm:w-[58%] lg:w-[44%]">
            {i.node}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-3">
        {button(-1, atStart, 'Previous projects')}
        {button(1, atEnd, 'Next projects')}
      </div>
    </div>
  )
}
