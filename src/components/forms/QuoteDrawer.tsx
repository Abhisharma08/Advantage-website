'use client'

import React, { useRef } from 'react'

/**
 * Header “Request a quote” side panel. Progressive enhancement: the
 * trigger is a normal link to the contact form; with JavaScript it opens a modal side drawer
 * (native <dialog>: focus is contained, Escape closes, focus returns to the trigger).
 */
export function QuoteDrawer({
  label,
  href,
  title,
  children,
}: {
  label: string
  href: string
  title: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <a
        href={href}
        className="btn btn-primary hidden whitespace-nowrap sm:inline-flex lg:px-4 xl:px-[1.35rem]"
        data-cta-location="header"
        aria-haspopup="dialog"
        onClick={(e) => {
          if (!ref.current) return
          e.preventDefault()
          ref.current.showModal()
        }}
      >
        {label}
      </a>
      <dialog
        ref={ref}
        aria-label={title}
        className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-md overflow-y-auto bg-white p-0 text-ink shadow-2xl backdrop:bg-night/60 open:animate-[drawer-in_200ms_ease-out] motion-reduce:open:animate-none"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close() // backdrop click
        }}
      >
        <div className="px-6 pt-5 pb-10">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-rule hover:bg-paper"
              aria-label="Close"
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  )
}
