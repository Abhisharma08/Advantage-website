'use client'

import React, { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'

/**
 * Hero slider — WAI-ARIA APG "auto-rotating carousel" pattern:
 * - rotation control is the first control; auto-rotation stops on hover, keyboard focus,
 *   hidden tab, and never starts for visitors who prefer reduced motion;
 * - previous/next buttons and a slide picker; slides are labelled "n of N";
 * - the slide container is aria-live="off" while rotating and "polite" when controlled manually;
 * - inactive slides are inert (not focusable, hidden from assistive tech).
 * Slides are server-rendered and stacked in one grid cell, so the hero height never shifts.
 */
type Slide = { label: string; node: React.ReactNode }

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(reducedMotionQuery)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function HeroSliderClient({
  slides,
  autoplay,
  intervalSeconds,
  label,
}: {
  slides: Slide[]
  autoplay: boolean
  intervalSeconds: number
  label: string
}) {
  const id = useId()
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hoverOrFocus, setHoverOrFocus] = useState(false)
  const [manual, setManual] = useState(false)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true, // server: assume no motion until the client knows
  )
  const [tabHidden, setTabHidden] = useState(false)
  const rootRef = useRef<HTMLElement>(null)

  const rotating = autoplay && !reducedMotion && !userPaused && count > 1
  const running = rotating && !hoverOrFocus && !tabHidden

  const go = useCallback(
    (next: number, byUser = true) => {
      setIndex(((next % count) + count) % count)
      if (byUser) setManual(true)
    },
    [count],
  )

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => go(index + 1, false), intervalSeconds * 1000)
    return () => window.clearTimeout(t)
  }, [running, index, intervalSeconds, go])

  if (count === 0) return null

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={label}
      className="relative isolate bg-ink"
      onMouseEnter={() => setHoverOrFocus(true)}
      onMouseLeave={() => setHoverOrFocus(false)}
      onFocus={() => setHoverOrFocus(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setHoverOrFocus(false)
      }}
    >
      <div id={`${id}-slides`} aria-live={rotating && !manual ? 'off' : 'polite'} className="grid">
        {slides.map((slide, i) => {
          const active = i === index
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${slide.label}`}
              aria-hidden={!active}
              inert={!active}
              className={[
                'h-full [grid-area:1/1] transition-opacity duration-700 ease-out motion-reduce:transition-none',
                active ? 'relative z-10 opacity-100' : 'pointer-events-none opacity-0',
              ].join(' ')}
            >
              {slide.node}
            </div>
          )
        })}
      </div>

      {count > 1 ? (
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="mx-auto flex w-full max-w-[82rem] items-center justify-center gap-2 px-[clamp(1.25rem,4vw,3rem)] pb-5 sm:justify-end sm:pb-6">
            {autoplay && !reducedMotion ? (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-white ring-1 ring-white/30 backdrop-blur-sm hover:bg-ink"
                aria-label={userPaused ? 'Start automatic slide show' : 'Stop automatic slide show'}
              >
                {userPaused ? (
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
                    <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
                    <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
                  </svg>
                )}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-controls={`${id}-slides`}
              aria-label="Previous slide"
              className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-white ring-1 ring-white/30 backdrop-blur-sm hover:bg-ink"
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
                <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <ol className="mx-1 flex items-center gap-1" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-controls={`${id}-slides`}
                    aria-label={`Slide ${i + 1}: ${slide.label}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="group grid h-11 place-items-center px-1"
                  >
                    <span
                      className={[
                        'relative block h-1.5 overflow-hidden rounded-full bg-white/40 transition-[width] duration-300 motion-reduce:transition-none',
                        i === index ? 'w-10' : 'w-4 group-hover:bg-white/70',
                      ].join(' ')}
                    >
                      {i === index ? (
                        <span
                          key={`${index}-${running}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-route"
                          style={
                            running
                              ? {
                                  width: '100%',
                                  transformOrigin: 'left',
                                  animation: `hero-progress ${intervalSeconds}s linear forwards`,
                                }
                              : { width: '100%' }
                          }
                        />
                      ) : null}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-controls={`${id}-slides`}
              aria-label="Next slide"
              className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-white ring-1 ring-white/30 backdrop-blur-sm hover:bg-ink"
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
                <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
