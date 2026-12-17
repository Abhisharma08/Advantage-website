'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { setHeaderMenuOpen } from './HeaderShell'
import React, { useEffect, useId, useRef, useState } from 'react'

export type NavLink = { label: string; href: string; newTab?: boolean }
export type NavItem =
  | { kind: 'link'; label: string; href: string }
  | { kind: 'menu'; label: string; groups: Array<{ heading: string; href?: string | null; links: NavLink[] }> }

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname.toLowerCase() === href.toLowerCase() || pathname.toLowerCase().startsWith(`${href.toLowerCase()}/`)
}

function A({ link, className, onClick, current }: { link: NavLink; className?: string; onClick?: () => void; current?: boolean }) {
  const external = /^https?:/.test(link.href)
  if (external) {
    return (
      <a href={link.href} className={className} target={link.newTab ? '_blank' : undefined} rel={link.newTab ? 'noopener noreferrer' : undefined}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className} onClick={onClick} aria-current={current ? 'page' : undefined}>
      {link.label}
    </Link>
  )
}

/** Column count for a group's links: keeps short groups compact and long groups balanced. */
function linkColumns(count: number) {
  if (count > 16) return 'grid-cols-2 xl:grid-cols-3'
  if (count > 6) return 'grid-cols-2'
  return 'grid-cols-1'
}

/**
 * Desktop mega menu (disclosure pattern). The panel spans the full header width (anchored to
 * the sticky header, not the button) so it never overflows the viewport; columns are sized by
 * how many services each group has. Closes on Escape, outside click, backdrop click or navigation.
 */
function DesktopMenu({ item, cta }: { item: Extract<NavItem, { kind: 'menu' }>; cta?: NavLink | null }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLLIElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    // Close the menu after navigation (state adjustment during render, no effect).
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    setHeaderMenuOpen(ref.current, open)
  }, [open])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const sectionActive = item.groups.some((g) => (g.href && isActive(pathname, g.href)) || g.links.some((l) => isActive(pathname, l.href)))
  // Proportional tracks: a group gets one track per link column it needs (min 1).
  const tracks = item.groups.map((g) => (g.links.length > 16 ? 3 : g.links.length > 6 ? 2 : 1))
  const template = tracks.map((t) => `minmax(0, ${t}fr)`).join(' ')

  return (
    // Not `relative`: the panel positions against the sticky header so it can span its full width.
    <li ref={ref}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={[
          'relative flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 text-[0.95rem] font-medium uppercase tracking-[0.02em] hover:text-route xl:px-3',
          open ? 'text-signal' : '',
          sectionActive ? 'after:absolute after:inset-x-2 after:-bottom-[0.95rem] after:h-1 after:rounded-full after:bg-route xl:after:inset-x-3' : '',
        ].join(' ')}
      >
        {item.label}
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}>
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </button>
      {open ? <div aria-hidden="true" className="fixed inset-x-0 top-[4.5rem] bottom-0 -z-10 bg-ink/30" onClick={() => setOpen(false)} /> : null}
      <div
        id={id}
        hidden={!open}
        className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-rule bg-white text-ink shadow-[0_24px_48px_-24px_rgba(5,7,72,0.35)]"
      >
        <div className="container-site py-8 xl:py-10">
          <div className="grid gap-x-10 gap-y-8" style={{ gridTemplateColumns: template }}>
            {item.groups.map((g) => (
              <section key={g.heading} aria-labelledby={`${id}-${g.heading}`}>
                <p id={`${id}-${g.heading}`} className="flex items-baseline justify-between gap-3 border-b-2 border-route pb-2.5">
                  {g.href ? (
                    <Link href={g.href} className="font-bold hover:text-signal-dark hover:underline">
                      {g.heading}
                    </Link>
                  ) : (
                    <span className="font-bold">{g.heading}</span>
                  )}
                  {g.links.length ? <span className="text-step--1 text-stone">{g.links.length}</span> : null}
                </p>
                {g.links.length ? (
                  <ul className={['mt-3 grid gap-x-6', linkColumns(g.links.length)].join(' ')}>
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <A
                          link={l}
                          current={isActive(pathname, l.href)}
                          className="block rounded-[var(--radius-sm)] py-1.5 text-step--1 leading-snug hover:text-signal-dark hover:underline aria-[current=page]:font-bold aria-[current=page]:text-signal-dark"
                        />
                      </li>
                    ))}
                  </ul>
                ) : g.href ? (
                  <Link href={g.href} className="link-text mt-4 inline-block text-step--1">
                    Explore {g.heading.toLowerCase()}
                  </Link>
                ) : null}
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
            <Link href="/services" className="link-text text-step--1">
              View all services
            </Link>
            {cta ? <A link={cta} className="btn btn-primary" /> : null}
          </div>
        </div>
      </div>
    </li>
  )
}

export function DesktopNav({ items, cta }: { items: NavItem[]; cta?: NavLink | null }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center">
        {items.map((item) =>
          item.kind === 'menu' ? (
            <DesktopMenu key={item.label} item={item} cta={cta} />
          ) : (
            <li key={item.label}>
              <A
                link={item}
                current={isActive(pathname, item.href)}
                className="relative flex min-h-11 items-center whitespace-nowrap px-2 text-[0.95rem] font-medium uppercase tracking-[0.02em] hover:text-route xl:px-3 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 xl:aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[0.95rem] aria-[current=page]:after:h-1 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-route"
              />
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
    setHeaderMenuOpen(buttonRef.current, open)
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
      <button ref={buttonRef} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)} className="flex min-h-11 items-center gap-2 rounded-full border-2 border-current px-4 font-medium">
        {open ? 'Close' : 'Menu'}
      </button>
      <div id={panelId} hidden={!open} className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-white px-5 pt-4 pb-10 text-ink">
        <nav aria-label="Main (mobile)">
          <ul className="divide-y divide-rule">
            {items.map((item) =>
              item.kind === 'menu' ? (
                <li key={item.label} className="py-2">
                  <details>
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between text-step-1 font-bold">{item.label}</summary>
                    <ul className="divide-y divide-rule border-y border-rule pb-1">
                      {item.groups.map((g) => (
                        <li key={g.heading}>
                          {g.links.length ? (
                            // Each service group collapses on its own so the menu stays short.
                            <details className="group/sub" open={g.links.some((l) => isActive(pathname, l.href))}>
                              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                                <span>{g.heading}</span>
                                <span className="flex items-center gap-2 text-step--1 font-semibold text-stone">
                                  {g.links.length}
                                  <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 transition-transform group-open/sub:rotate-180 motion-reduce:transition-none">
                                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                                  </svg>
                                </span>
                              </summary>
                              <ul className="grid grid-cols-1 gap-x-4 pb-3 min-[420px]:grid-cols-2">
                                {g.href ? (
                                  <li className="min-[420px]:col-span-2">
                                    <Link href={g.href} className="link-text flex min-h-11 items-center">
                                      All {g.heading.toLowerCase()} services
                                    </Link>
                                  </li>
                                ) : null}
                                {g.links.map((l) => (
                                  <li key={l.href}>
                                    <A link={l} current={isActive(pathname, l.href)} className="flex min-h-11 items-center text-ink/80 hover:text-ink aria-[current=page]:font-bold aria-[current=page]:text-signal-dark" />
                                  </li>
                                ))}
                              </ul>
                            </details>
                          ) : g.href ? (
                            <Link href={g.href} className="flex min-h-12 items-center font-bold">
                              {g.heading}
                            </Link>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <A link={item} current={isActive(pathname, item.href)} className="flex min-h-12 items-center text-step-1 font-bold aria-[current=page]:text-signal-dark" />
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
