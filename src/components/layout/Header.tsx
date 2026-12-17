import Link from 'next/link'
import React from 'react'

import { resolveHref } from '@/components/ui/CMSLink'
import { isMediaDoc } from '@/components/ui/Media'
import { ContactCards, enquiryFormProps } from '@/components/blocks/ConversionBlocks'
import { EnquiryFormClient } from '@/components/forms/EnquiryFormClient'
import { QuoteDrawer } from '@/components/forms/QuoteDrawer'
import { RichText } from '@/components/ui/RichText'
import { getFormByKey, getGlobal } from '@/lib/cms/queries'
import { mediaSrc } from '@/lib/url'
import { HeaderShell } from './HeaderShell'
import { DesktopNav, MobileNav, type NavItem, type NavLink } from './NavClient'

export async function Header() {
  const [header, settings, quoteForm] = await Promise.all([getGlobal('header'), getGlobal('site-settings'), getFormByKey('enquiry')])
  const formProps = quoteForm ? await enquiryFormProps(quoteForm) : null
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
  const logoDark = isMediaDoc(settings.logoOnDark) ? settings.logoOnDark : null
  const phone = header.showContactShortcuts && settings.phone ? { href: `tel:${settings.phone}`, label: settings.phoneDisplay ?? settings.phone } : null

  return (
    <HeaderShell>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 xl:gap-6">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${settings.siteName} home`}>
          {logo?.url ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mediaSrc(logo.url)} alt="" width={logo.width ?? 160} height={logo.height ?? 48} className="logo-on-light h-10 w-auto" />
              {logoDark?.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaSrc(logoDark.url)} alt="" width={logoDark.width ?? 160} height={logoDark.height ?? 48} className="logo-on-dark h-10 w-auto" />
              ) : null}
            </>
          ) : (
            <span className="text-step-1 font-extrabold [font-variation-settings:'wdth'_120]">{settings.siteName}</span>
          )}
        </Link>
        <DesktopNav items={items} cta={cta} />
        <div className="flex items-center gap-3">
          {phone ? (
            <a href={phone.href} className="hidden font-medium xl:inline" data-track="click_to_call" data-cta-location="header">
              {phone.label}
            </a>
          ) : null}
          {cta && formProps && quoteForm ? (
            <QuoteDrawer label={cta.label} href={cta.href} title={quoteForm.title}>
              <h2 className="text-step-3">{quoteForm.title}</h2>
              <div className="mt-6 [&_.col-span-2.sm\:col-span-1]:col-span-2 [&_button[type=submit]]:w-full">
                <EnquiryFormClient {...formProps} confirmation={<RichText data={quoteForm.confirmationMessage} />} pageType="drawer" ctaLocation="header-drawer" />
              </div>
              <h2 className="mt-10 text-step-2">Get in touch</h2>
              <div className="mt-5">
                <ContactCards settings={settings} />
              </div>
            </QuoteDrawer>
          ) : cta ? (
            <Link href={cta.href} className="btn btn-primary hidden whitespace-nowrap sm:inline-flex lg:px-4 xl:px-[1.35rem]" data-cta-location="header">
              {cta.label}
            </Link>
          ) : null}
          <MobileNav items={items} cta={cta} phone={phone} />
        </div>
      </div>
    </HeaderShell>
  )
}
