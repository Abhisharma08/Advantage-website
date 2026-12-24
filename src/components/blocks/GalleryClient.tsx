'use client'

import Image from 'next/image'
import React, { useCallback, useEffect, useRef, useState } from 'react'

export type GalleryItem = {
  src: string
  thumb: string
  width: number
  height: number
  alt: string
  caption?: string | null
}

/** Accessible gallery: native <dialog> lightbox with keyboard navigation, progressive "show more". */
export function GalleryClient({
  items,
  initialCount,
  lightbox,
  masonry,
}: {
  items: GalleryItem[]
  initialCount: number
  lightbox: boolean
  masonry: boolean
}) {
  const [visible, setVisible] = useState(Math.min(initialCount, items.length))
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    dialogRef.current?.close()
    setIndex(null)
    openerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (index !== null && dialogRef.current && !dialogRef.current.open)
      dialogRef.current.showModal()
  }, [index])

  const step = (d: number) =>
    setIndex((i) => (i === null ? i : (i + d + items.length) % items.length))
  const current = index !== null ? items[index] : null

  return (
    <>
      <ul
        className={
          masonry
            ? 'columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3'
            : 'grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4'
        }
      >
        {items.slice(0, visible).map((item, i) => (
          <li key={item.src + i} className="break-inside-avoid">
            <figure>
              {lightbox ? (
                <button
                  type="button"
                  className="block w-full overflow-hidden rounded-[var(--radius-sm)] bg-rule"
                  onClick={(e) => {
                    openerRef.current = e.currentTarget
                    setIndex(i)
                  }}
                  aria-label={`Open image: ${item.alt || item.caption || `image ${i + 1}`}`}
                >
                  <Image
                    src={item.thumb}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className={
                      masonry ? 'h-auto w-full' : 'aspect-[4/3] h-full w-full object-cover'
                    }
                  />
                </button>
              ) : (
                <Image
                  src={item.thumb}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className={
                    masonry
                      ? 'h-auto w-full rounded-[var(--radius-sm)]'
                      : 'aspect-[4/3] w-full rounded-[var(--radius-sm)] object-cover'
                  }
                />
              )}
              {item.caption ? (
                <figcaption className="mt-1.5 text-step--1 text-stone">{item.caption}</figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>
      {visible < items.length ? (
        <div className="mt-8">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setVisible((v) => Math.min(v + initialCount, items.length))}
          >
            Show more photos ({items.length - visible} more)
          </button>
        </div>
      ) : null}
      {lightbox ? (
        <dialog
          ref={dialogRef}
          onClose={close}
          onCancel={close}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1)
            if (e.key === 'ArrowLeft') step(-1)
          }}
          aria-label="Image viewer"
          className="m-auto max-h-[95vh] max-w-[95vw] bg-transparent p-0 backdrop:bg-ink/90"
        >
          {current ? (
            <figure className="flex flex-col items-center">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="95vw"
                className="max-h-[80vh] w-auto object-contain"
              />
              <figcaption className="mt-3 max-w-2xl text-center text-white">
                {current.caption || current.alt}
              </figcaption>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className="btn btn-secondary text-white"
                  onClick={() => step(-1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn btn-secondary text-white"
                  onClick={() => step(1)}
                >
                  Next
                </button>
                <button type="button" className="btn btn-primary" onClick={close} autoFocus>
                  Close
                </button>
              </div>
            </figure>
          ) : null}
        </dialog>
      ) : null}
    </>
  )
}
