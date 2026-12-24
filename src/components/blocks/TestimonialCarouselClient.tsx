'use client'

import React, { useCallback, useId, useRef, useState } from 'react'

export type TestimonialItem = { id: number; quote: string; name: string; detail?: string | null }

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')
}

/**
 * Testimonial carousel (WAI-ARIA APG carousel pattern, manual only):
 * - never rotates on its own, so quotes do not move while someone is reading;
 * - previous/next buttons, slide picker, arrow keys and swipe;
 * - slide changes are announced politely; inactive slides are inert.
 * Slides share one grid cell, so the tallest quote sets the height and nothing jumps.
 */
export function TestimonialCarouselClient({
  heading,
  headingId,
  items,
}: {
  heading?: string | null
  headingId?: string
  items: TestimonialItem[]
}) {
  const id = useId()
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)
  const count = items.length
  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count])

  const controls = (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-controls={`${id}-slides`}
        aria-label="Previous testimonial"
        className="grid h-12 w-12 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-route hover:bg-route hover:text-night motion-reduce:transition-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12.5 4.5L7 10l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-controls={`${id}-slides`}
        aria-label="Next testimonial"
        className="grid h-12 w-12 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-route hover:bg-route hover:text-night motion-reduce:transition-none"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M7.5 4.5L13 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className="ml-2 text-step--1 text-white/70" aria-hidden="true">
        {index + 1} / {count}
      </p>
    </div>
  )

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      className="grid gap-10 lg:grid-cols-12 lg:gap-14"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div className="flex flex-col justify-between gap-8 lg:col-span-4">
        {heading ? (
          <h2
            id={headingId}
            className="text-[clamp(2rem,1.4rem+2vw,3rem)] leading-tight text-white"
          >
            {heading}
          </h2>
        ) : null}
        <div className="hidden lg:block">{controls}</div>
      </div>

      <div className="lg:col-span-8">
        <div
          id={`${id}-slides`}
          aria-live="polite"
          className="grid"
          onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            const start = touchX.current
            const end = e.changedTouches[0]?.clientX
            touchX.current = null
            if (start == null || end == null || Math.abs(end - start) < 40) return
            go(end < start ? index + 1 : index - 1)
          }}
        >
          {items.map((t, i) => {
            const active = i === index
            return (
              // The slide semantics sit on a wrapper: <figure> may not take role="group".
              <div
                key={t.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                inert={!active}
                aria-hidden={!active}
                className={[
                  'relative rounded-[var(--radius-md)] bg-white/[0.06] p-7 ring-1 ring-white/10 [grid-area:1/1] sm:p-10',
                  'transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
                  active
                    ? 'translate-x-0 opacity-100'
                    : 'pointer-events-none translate-x-6 opacity-0',
                ].join(' ')}
              >
                <figure>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 36"
                    className="h-10 w-14 text-route sm:h-12 sm:w-16"
                    fill="currentColor"
                  >
                    <path d="M0 36V22C0 9.5 6.4 2.2 19.2 0l2 4.6C14.4 6.4 11 10.4 10.6 16.6H20V36H0zm28 0V22C28 9.5 34.4 2.2 47.2 0l.8 4.6c-6.8 1.8-10.2 5.8-10.6 12H48V36H28z" />
                  </svg>
                  <blockquote className="mt-6 text-[clamp(1.2rem,1rem+0.8vw,1.65rem)] leading-relaxed font-medium text-white">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-route text-step-0 font-bold text-night"
                    >
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{t.name}</span>
                      {t.detail ? (
                        <span className="block text-step--1 text-white/70">{t.detail}</span>
                      ) : null}
                    </span>
                  </figcaption>
                </figure>
              </div>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div role="group" aria-label="Choose a testimonial" className="flex gap-2">
            {items.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Testimonial ${i + 1}: ${t.name}`}
                aria-current={i === index ? 'true' : undefined}
                aria-controls={`${id}-slides`}
                className="group grid h-11 place-items-center"
              >
                <span
                  className={[
                    'block h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none',
                    i === index ? 'w-12 bg-route' : 'w-6 bg-white/35 group-hover:bg-white/60',
                  ].join(' ')}
                />
              </button>
            ))}
          </div>
          <div className="lg:hidden">{controls}</div>
        </div>
      </div>
    </div>
  )
}
