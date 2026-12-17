'use client'

import React, { useEffect, useRef } from 'react'

/** Header wrapper: marks itself as scrolled so CSS can switch from transparent to solid. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => el.setAttribute('data-scrolled', window.scrollY > 24 ? 'true' : 'false')
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header ref={ref} className="site-header" data-scrolled="false">
      {children}
    </header>
  )
}

/** Lets menus force the solid header while open (readable panel + logo). */
export function setHeaderMenuOpen(from: Element | null, open: boolean) {
  from?.closest('.site-header')?.setAttribute('data-menu-open', open ? 'true' : 'false')
}
