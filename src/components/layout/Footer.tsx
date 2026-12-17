import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc } from '@/components/ui/Media'
import { getGlobal } from '@/lib/cms/queries'
import { mediaSrc } from '@/lib/url'

export async function Footer() {
  const [footer, settings] = await Promise.all([getGlobal('footer'), getGlobal('site-settings')])
  const profile = isMediaDoc(settings.corporateProfile) ? settings.corporateProfile : null
  const logo = isMediaDoc(settings.logoOnDark) ? settings.logoOnDark : null
  const a = settings.address
  const whatsappHref = settings.whatsapp
    ? `https://wa.me/${settings.whatsapp}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ''}`
    : null

  return (
    <footer className="on-dark bg-ink text-white">
      <div aria-hidden="true" className="grid h-1.5 grid-cols-3">
        <span className="bg-signal" />
        <span className="bg-route" />
        <span className="bg-stone" />
      </div>
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {logo?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={mediaSrc(logo.url)} alt={settings.siteName} width={logo.width ?? 250} height={logo.height ?? 50} className="mb-8 h-10 w-auto" />
            ) : null}
            {footer.headline ? <p className="max-w-md text-step-3 font-extrabold leading-tight [font-variation-settings:'wdth'_112]">{footer.headline}</p> : null}
            {footer.tagline ? <p className="mt-4 max-w-md text-white/75">{footer.tagline}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {settings.phone ? (
                <a href={`tel:${settings.phone}`} className="btn btn-primary" data-track="click_to_call" data-cta-location="footer">
                  Call {settings.phoneDisplay ?? settings.phone}
                </a>
              ) : null}
              {whatsappHref ? (
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-white" data-track="click_whatsapp" data-cta-location="footer">
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {(footer.columns ?? []).map((col, i) => (
              <nav key={col.id ?? i} aria-label={col.heading}>
                <p className="text-step--1 font-bold text-white/60">{col.heading}</p>
                <ul className="mt-4 space-y-2.5">
                  {(col.links ?? []).map((l, j) => (
                    <li key={l.id ?? j}>
                      <CMSLink link={l.link} className="text-white/90 underline-offset-4 hover:text-white hover:underline" />
                    </li>
                  ))}
                  {i === 0 && profile?.url ? (
                    <li>
                      <a href={mediaSrc(profile.url)} className="text-white/90 underline-offset-4 hover:text-white hover:underline" data-track="download_profile" data-cta-location="footer">
                        Corporate profile (PDF)
                      </a>
                    </li>
                  ) : null}
                </ul>
              </nav>
            ))}
            <div>
              <p className="text-step--1 font-bold text-white/60">Office</p>
              <address className="mt-4 not-italic text-white/90">
                {a?.street ? <span className="block">{a.street}</span> : null}
                {a?.locality ? <span className="block">{[a.locality, a.postalCode].filter(Boolean).join(' – ')}</span> : null}
              </address>
              {settings.email ? (
                <a href={`mailto:${settings.email}`} className="mt-4 block break-words text-white/90 underline-offset-4 hover:text-white hover:underline">
                  {settings.email}
                </a>
              ) : null}
              {settings.hours?.length ? (
                <ul className="mt-4 text-step--1 text-white/70">
                  {settings.hours.map((h, k) => (
                    <li key={h.id ?? k}>
                      {h.label}: {h.value}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-site flex flex-col gap-4 py-6 text-step--1 text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {footer.copyright || settings.siteName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {(footer.legalLinks ?? []).map((l, i) => (
              <li key={l.id ?? i}>
                <CMSLink link={l.link} className="underline-offset-4 hover:text-white hover:underline" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
