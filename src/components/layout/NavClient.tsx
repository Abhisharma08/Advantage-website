'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useId, useRef, useState } from 'react'

export type NavLink = { label: string; href: string; newTab?: boolean }
export type NavItem =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'menu'; label: string; groups: Array<{ heading: string; href?: string | null; links: NavLink[] }> }

function A({ link, className, onClick }: { link: NavLink; className?: string; onClick?: () => void }) {
  const external = /^https?:/.test(link.href)
  if (external) {
    return (
      <a href={link.href} className={className} target={link.newTab ? '_blank' : undefined} rel={link.newTab ? 'noopener noreferrer' : undefined}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  )
}

/** Desktop disclosure menu (button + region), closes on Escape / outside click / navigation. */
function DesktopMenu({ item }: { item: Extract<NavItem, { kind: 'menu' }> }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLLIElement>(null)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    // Close the menu after navigation (state adjustment during render, no effect).
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <li ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="flex min-h-11 items-center gap-1.5 px-3 font-semibold hover:text-signal-dark">
        {item.label}
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      <div id={id} hidden={!open} className="absolute top-full left-1/2 z-50 mt-2 w-[min(64rem,92vw)] -translate-x-1/2 rounded-[var(--radius-md)] border border-rule bg-white p-8 shadow-[0_24px_48px_-24px_rgba(27,42,34,0.35)]">
        <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${Math.min(item.groups.length, 3)}, minmax(0, 1fr))` }}>
          {item.groups.map((g) => (
            <div key={g.heading}>
              <p className="mb-3 border-b-2 border-route pb-2 font-bold">
                {g.href ? (
                  <Link href={g.href} className="hover:text-signal-dark hover:underline">
                    {g.heading}
                  </Link>
                ) : (
                  g.heading
                )}
              </p>
              <ul className={g.links.length > 12 ? 'columns-2 gap-6' : ''}>
                {g.links.map((l) => (
                  <li key={l.href} className="break-inside-avoid">
                    <A link={l} className="block py-1 text-step--1 hover:text-signal-dark hover:underline" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </li>
  )
}

export function DesktopNav({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center">
        {items.map((item) =>
          item.kind === 'menu' ? (
            <DesktopMenu key={item.label} item={item} />
          ) : (
            <li key={item.label}>
              <A link={item} className="flex min-h-11 items-center px-3 font-semibold hover:text-signal-dark" />
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}

export function MobileNav({ items, cta, phone }: { items: NavItem[]; cta?: NavLink | null; phone?: { href: string; label: string } | null }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const panelId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <div className="lg:hidden">
      <button ref={buttonRef} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)} className="flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border-2 border-ink px-3 font-semibold">
        {open ? 'Close' : 'Menu'}
      </button>
      <div id={panelId} hidden={!open} className="fixed inset-x-0 top-[var(--header-h,4.5rem)] bottom-0 z-40 overflow-y-auto bg-white px-5 pt-4 pb-10">
        <nav aria-label="Main (mobile)">
          <ul className="divide-y divide-rule">
            {items.map((item) =>
              item.kind === 'menu' ? (
                <li key={item.label} className="py-2">
                  <details>
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between text-step-1 font-bold">{item.label}</summary>
                    <div className="space-y-5 pt-2 pb-4">
                      {item.groups.map((g) => (
                        <div key={g.heading}>
                          <p className="font-bold">{g.href ? <Link href={g.href}>{g.heading}</Link> : g.heading}</p>
                          <ul className="mt-2 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                            {g.links.map((l) => (
                              <li key={l.href}>
                                <A link={l} className="block py-2 text-stone hover:text-ink" />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <A link={item} className="flex min-h-12 items-center text-step-1 font-bold" />
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          {cta ? <A link={cta} className="btn btn-primary justify-center" /> : null}
          {phone ? (
            <a href={phone.href} className="btn btn-secondary justify-center" data-track="click_to_call" data-cta-location="mobile-menu">
              Call {phone.label}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
