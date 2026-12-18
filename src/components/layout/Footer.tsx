import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { isMediaDoc } from '@/components/ui/Media'
import { getGlobal } from '@/lib/cms/queries'
import { mediaSrc } from '@/lib/url'

/** Simple brand marks for social links (drawn for this project; 24×24). */
const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  facebook: <path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z" fill="currentColor" />,
  instagram: (
    <>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </>
  ),
  linkedin: (
    <path
      d="M4 9h4v11H4zM6 3.5a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.6 0 4.4 2.3 4.4 5.4V20h-4v-5.2c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9V20h-4z"
      fill="currentColor"
    />
  ),
  youtube: (
    <path
      d="M22 8.2a3 3 0 00-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 002 8.2 31 31 0 001.6 12 31 31 0 002 15.8a3 3 0 002.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 002.1-2.1 31 31 0 00.4-3.8 31 31 0 00-.4-3.8zM10 15V9l5.2 3z"
      fill="currentColor"
    />
  ),
  x: (
    <path
      d="M4 4h4.5l4 5.6L17.5 4H20l-6.3 7.3L20.5 20H16l-4.3-6-5.3 6H4l6.6-7.6z"
      fill="currentColor"
    />
  ),
  whatsapp: (
    <path
      d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  ),
}

export async function Footer() {
  const [footer, settings] = await Promise.all([getGlobal('footer'), getGlobal('site-settings')])
  const profile = isMediaDoc(settings.corporateProfile) ? settings.corporateProfile : null
  const a = settings.address
  const socials = [
    ...(settings.socialLinks ?? []).map((s) => ({ platform: s.platform, url: s.url })),
    ...(settings.whatsapp
      ? [
          {
            platform: 'whatsapp',
            url: `https://wa.me/${settings.whatsapp}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ''}`,
          },
        ]
      : []),
  ]
  const [servicesCol, linksCol, ...extraCols] = footer.columns ?? []
  const colHeading = 'text-step-1 font-medium uppercase text-white'
  const linkCls = 'text-white/70 underline-offset-4 hover:text-white hover:underline'

  return (
    // Footer: near-black navy, headline + contact on the left, three link columns.
    <footer className="on-dark bg-night text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {footer.headline ? (
              <p className="max-w-sm text-step-3 font-medium leading-tight text-white">
                {footer.headline}
              </p>
            ) : null}
            <div className="mt-8 space-y-3 text-step-1">
              {settings.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="block break-words text-white hover:underline"
                >
                  {settings.email}
                </a>
              ) : null}
              {settings.phone ? (
                <a
                  href={`tel:${settings.phone}`}
                  className="block text-white hover:underline"
                  data-track="click_to_call"
                  data-cta-location="footer"
                >
                  {settings.phoneDisplay ?? settings.phone}
                </a>
              ) : null}
            </div>
            {socials.length ? (
              <ul className="mt-6 flex gap-4" aria-label="Social media">
                {socials.map((s) => (
                  <li key={s.platform}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-10 w-10 place-items-center rounded-full text-route hover:bg-white/10"
                      {...(s.platform === 'whatsapp'
                        ? { 'data-track': 'click_whatsapp', 'data-cta-location': 'footer' }
                        : {})}
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
                        {SOCIAL_ICONS[s.platform] ?? null}
                      </svg>
                      <span className="sr-only">
                        {s.platform === 'x'
                          ? 'X'
                          : s.platform.charAt(0).toUpperCase() + s.platform.slice(1)}{' '}
                        (opens in a new tab)
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className={colHeading}>Our address</p>
              <address className="mt-5 not-italic leading-relaxed text-white/70">
                {a?.street ? <span className="block">{a.street}</span> : null}
                {a?.locality ? (
                  <span className="block">
                    {[a.locality, a.postalCode].filter(Boolean).join(' – ')}
                  </span>
                ) : null}
              </address>
              {settings.hours?.length ? (
                <ul className="mt-4 text-step--1 text-white/60">
                  {settings.hours.map((h, k) => (
                    <li key={h.id ?? k}>
                      {h.label}: {h.value}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {[servicesCol, linksCol, ...extraCols].filter(Boolean).map((col, i) => (
              <nav key={col!.id ?? i} aria-label={col!.heading}>
                <p className={colHeading}>{col!.heading}</p>
                <ul className="mt-5 space-y-2.5">
                  {(col!.links ?? []).map((l, j) => (
                    <li key={l.id ?? j}>
                      <CMSLink link={l.link} className={linkCls} />
                    </li>
                  ))}
                  {i === 0 && profile?.url ? (
                    <li>
                      <a
                        href={mediaSrc(profile.url)}
                        className={linkCls}
                        data-track="download_profile"
                        data-cta-location="footer"
                      >
                        Corporate Profile
                      </a>
                    </li>
                  ) : null}
                  {i === 1
                    ? (footer.legalLinks ?? []).map((l, j) => (
                        <li key={`legal-${l.id ?? j}`}>
                          <CMSLink link={l.link} className={linkCls} />
                        </li>
                      ))
                    : null}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-6 text-center text-step--1 text-white/60">
          © {new Date().getFullYear()} {footer.copyright || settings.siteName}
        </p>
      </div>
    </footer>
  )
}
