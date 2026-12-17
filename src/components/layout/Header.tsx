import Link from 'next/link'
import React from 'react'

import { resolveHref } from '@/components/ui/CMSLink'
import { isMediaDoc } from '@/components/ui/Media'
import { getGlobal } from '@/lib/cms/queries'
import { mediaSrc } from '@/lib/url'
import { DesktopNav, MobileNav, type NavItem, type NavLink } from './NavClient'

export async function Header() {
  const [header, settings] = await Promise.all([getGlobal('header'), getGlobal('site-settings')])
  const items: NavItem[] = (header.navItems ?? [])
    .map((item): NavItem | null => {
      if (item.kind === 'menu') {
        const groups = (item.groups ?? []).map((g) => ({
          heading: g.heading,
          href: resolveHref(g.headingLink),
          links: (g.links ?? [])
            .map((l): NavLink => ({ label: l.link?.label ?? '', href: resolveHref(l.link) ?? '', newTab: Boolean(l.link?.newTab) }))
            .filter((l): l is NavLink => Boolean(l.label && l.href)),
        }))
        return { kind: 'menu', label: item.label, groups }
      }
      const href = resolveHref(item.link)
      return href ? { kind: 'link', label: item.label, href } : null
    })
    .filter((x): x is NavItem => x !== null)
  const ctaHref = resolveHref(header.quoteCta)
  const cta = ctaHref && header.quoteCta?.label ? { label: header.quoteCta.label, href: ctaHref } : null
  const logo = isMediaDoc(settings.logo) ? settings.logo : null
  const phone = header.showContactShortcuts && settings.phone ? { href: `tel:${settings.phone}`, label: settings.phoneDisplay ?? settings.phone } : null

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white [--header-h:4.5rem]">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 xl:gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${settings.siteName} home`}>
          {logo?.url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mediaSrc(logo.url)} alt="" width={logo.width ?? 160} height={logo.height ?? 48} className="h-10 w-auto" />
          ) : (
            <span className="text-step-1 font-extrabold [font-variation-settings:'wdth'_120]">{settings.siteName}</span>
          )}
        </Link>
        <DesktopNav items={items} cta={cta} />
        <div className="flex items-center gap-3">
          {phone ? (
            <a href={phone.href} className="hidden font-semibold xl:inline" data-track="click_to_call" data-cta-location="header">
              {phone.label}
            </a>
          ) : null}
          {cta ? (
            <Link href={cta.href} className="btn btn-primary hidden whitespace-nowrap sm:inline-flex lg:px-4 xl:px-[1.35rem]" data-cta-location="header">
              {cta.label}
            </Link>
          ) : null}
          <MobileNav items={items} cta={cta} phone={phone} />
        </div>
      </div>
    </header>
  )
}
