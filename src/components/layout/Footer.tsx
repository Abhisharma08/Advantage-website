import React from 'react'

import { ContactList } from '@/components/blocks/ConversionBlocks'
import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc } from '@/components/ui/Media'
import { getGlobal } from '@/lib/cms/queries'
import { mediaSrc } from '@/lib/url'

export async function Footer() {
  const [footer, settings] = await Promise.all([getGlobal('footer'), getGlobal('site-settings')])
  const profile = isMediaDoc(settings.corporateProfile) ? settings.corporateProfile : null
  return (
    <footer className="on-dark bg-ink text-white">
      <div aria-hidden="true" className="h-2 bg-[linear-gradient(90deg,var(--color-signal)_0_33.3%,var(--color-route)_33.3%_66.6%,var(--color-stone)_66.6%)]" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          {footer.headline ? <p className="text-step-3 font-extrabold [font-variation-settings:'wdth'_118]">{footer.headline}</p> : null}
          {footer.tagline ? <p className="mt-4 text-white/80">{footer.tagline}</p> : null}
          <div className="mt-8 text-white/90 [&_.link-text]:text-white">
            <ContactList settings={settings} showWhatsApp />
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:col-start-6 lg:grid-cols-3">
          {(footer.columns ?? []).map((col, i) => (
            <nav key={col.id ?? i} aria-label={col.heading}>
              <p className="font-bold">{col.heading}</p>
              <ul className="mt-4 space-y-2 text-white/80">
                {(col.links ?? []).map((l, j) => (
                  <li key={l.id ?? j}>
                    <CMSLink link={l.link} className="hover:text-white hover:underline" />
                  </li>
                ))}
                {i === 0 && profile?.url ? (
                  <li>
                    <a href={mediaSrc(profile.url)} className="hover:text-white hover:underline" data-track="download_profile" data-cta-location="footer">
                      Corporate profile (PDF)
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-site flex flex-col gap-4 py-6 text-step--1 text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {footer.copyright || settings.siteName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {(footer.legalLinks ?? []).map((l, i) => (
              <li key={l.id ?? i}>
                <CMSLink link={l.link} className="hover:text-white hover:underline" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
