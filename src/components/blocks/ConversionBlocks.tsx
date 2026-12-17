import React from 'react'

import { EnquiryFormClient, type FormFieldDef } from '@/components/forms/EnquiryFormClient'
import { RichText } from '@/components/ui/RichText'
import { Section } from '@/components/ui/Section'
import { getForm, getGlobal, listServices, relationId } from '@/lib/cms/queries'
import { slugify } from '@/lib/routing/normalize'
import type { Service, SiteSetting } from '@/payload-types'
import type { BlockProps } from './types'

export function ContactList({ settings, showHours = true, showWhatsApp = true }: { settings: SiteSetting; showHours?: boolean; showWhatsApp?: boolean }) {
  const a = settings.address
  const address = [a?.street, [a?.locality, a?.postalCode].filter(Boolean).join(' – ')].filter(Boolean)
  return (
    <dl className="space-y-6">
      {settings.phone ? (
        <div>
          <dt className="font-bold">Phone</dt>
          <dd>
            <a href={`tel:${settings.phone}`} className="link-text text-step-1" data-track="click_to_call" data-cta-location="contact-details">
              {settings.phoneDisplay ?? settings.phone}
            </a>
          </dd>
        </div>
      ) : null}
      {showWhatsApp && settings.whatsapp ? (
        <div>
          <dt className="font-bold">WhatsApp</dt>
          <dd>
            <a
              href={`https://wa.me/${settings.whatsapp}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-text"
              data-track="click_whatsapp"
              data-cta-location="contact-details"
            >
              Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </dd>
        </div>
      ) : null}
      {settings.email ? (
        <div>
          <dt className="font-bold">Email</dt>
          <dd>
            <a href={`mailto:${settings.email}`} className="link-text">
              {settings.email}
            </a>
          </dd>
        </div>
      ) : null}
      {address.length ? (
        <div>
          <dt className="font-bold">Office</dt>
          <dd>
            <address className="not-italic">
              {address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </dd>
        </div>
      ) : null}
      {showHours && settings.hours?.length ? (
        <div>
          <dt className="font-bold">Hours</dt>
          <dd>
            <ul>
              {settings.hours.map((h, i) => (
                <li key={h.id ?? i}>
                  {h.label}: {h.value}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ) : null}
    </dl>
  )
}

const CARD_ICONS = {
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  phone: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  whatsapp: 'M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z',
} as const

/** Contact cards (live-site style): tinted box, icon, small uppercase label, bold value. */
export function ContactCards({ settings }: { settings: SiteSetting }) {
  const items = [
    settings.email ? { key: 'mail' as const, label: 'Mail us', value: settings.email, href: `mailto:${settings.email}`, track: undefined } : null,
    settings.phone ? { key: 'phone' as const, label: 'Our contact number', value: settings.phoneDisplay ?? settings.phone, href: `tel:${settings.phone}`, track: 'click_to_call' } : null,
    settings.whatsapp
      ? {
          key: 'whatsapp' as const,
          label: 'Our WhatsApp number',
          value: settings.phoneDisplay ?? settings.whatsapp,
          href: `https://wa.me/${settings.whatsapp}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ''}`,
          track: 'click_whatsapp',
        }
      : null,
  ].filter((x): x is NonNullable<typeof x> => x !== null)
  return (
    <ul className="space-y-4">
      {items.map((it) => (
        <li key={it.key}>
          <a
            href={it.href}
            {...(it.key === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            {...(it.track ? { 'data-track': it.track, 'data-cta-location': 'contact-cards' } : {})}
            className="flex items-center gap-5 rounded-[var(--radius-md)] bg-signal-tint px-6 py-5 ring-1 ring-route/30 transition-shadow hover:shadow-[0_12px_28px_-18px_rgba(46,125,15,0.8)]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 shrink-0 text-ink">
              <path d={CARD_ICONS[it.key]} />
            </svg>
            <span className="border-l border-ink/15 pl-5">
              <span className="block text-step--1 font-medium uppercase tracking-[0.12em] text-stone">{it.label}</span>
              <span className="block text-step-1 font-semibold text-ink">{it.value}</span>
              {it.key === 'whatsapp' ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export async function EnquiryFormBlock({ block, ctx }: BlockProps<'enquiryForm'>) {
  const formId = relationId(block.form)
  const form = formId ? await getForm(formId) : null
  if (!form) return null
  const offered = (form.services ?? []).map(relationId).filter((x): x is number => x !== null)
  const services = await listServices({ ids: offered.length ? offered : undefined, limit: 200 })
  const settings = block.showContactDetails ? await getGlobal('site-settings') : null
  const fields: FormFieldDef[] = (form.fields ?? []).map((f) => ({
    name: f.name as FormFieldDef['name'],
    label: f.label,
    required: Boolean(f.required),
    width: (f.width ?? 'full') as 'full' | 'half',
    placeholder: f.placeholder,
    options: (f.options ?? []).map((o) => o.label),
  }))
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  const defaultService = ctx.collection === 'services' ? (ctx.doc as Service).title : undefined
  const group = ctx.collection === 'services' && typeof (ctx.doc as Service).group === 'object' ? ((ctx.doc as Service).group as { key?: string }).key : undefined
  const formNode = (
    <EnquiryFormClient
      formKey={form.key}
      fields={fields}
      services={services.map((s) => s.title)}
      submitLabel={form.submitLabel ?? 'Send enquiry'}
      consentText={form.consentText}
      confirmation={<RichText data={form.confirmationMessage} />}
      pageType={ctx.collection}
      serviceGroup={group}
      ctaLocation={block.settings?.anchorId || 'enquiry-form'}
      defaultService={defaultService}
    />
  )
  return (
    <Section settings={{ ...block.settings, background: block.settings?.background === 'muted' ? 'default' : block.settings?.background }} labelledBy={id}>
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className={settings ? 'lg:col-span-5' : 'lg:col-span-12'}>
          {block.heading ? <h2 id={id}>{block.heading}</h2> : null}
          {block.intro ? <p className="mt-4 font-medium uppercase tracking-[0.04em] text-ink">{block.intro}</p> : null}
          {settings ? (
            <div className="mt-8">
              <ContactCards settings={settings} />
            </div>
          ) : null}
        </div>
        <div className={settings ? 'lg:col-span-7' : 'lg:col-span-12'}>
          {/* Tinted form panel with white fields (live-site style). */}
          <div className="rounded-[var(--radius-md)] bg-signal-tint p-6 ring-1 ring-route/30 sm:p-8 [&_input:not([type=checkbox])]:bg-white [&_select]:bg-white [&_textarea]:bg-white [&_button[type=submit]]:w-full">
            {formNode}
            <p className="mt-4 flex items-center justify-center gap-2 text-step--1 text-ink">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M4 7V5a4 4 0 118 0v2h1v8H3V7h1zm2 0h4V5a2 2 0 10-4 0v2z" />
              </svg>
              We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export async function ContactDetailsBlock({ block }: BlockProps<'contactDetails'>) {
  const settings = await getGlobal('site-settings')
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  const q = settings.address?.mapQuery
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site grid gap-12 md:grid-cols-2">
        <div>
          {block.heading ? <h2 id={id} className="mb-6 text-step-3">{block.heading}</h2> : null}
          {block.intro ? <p className="mb-6 measure text-stone">{block.intro}</p> : null}
          <ContactList settings={settings} showHours={block.showHours !== false} showWhatsApp={block.showWhatsApp !== false} />
        </div>
        {block.showMap && q ? (
          <div className="flex flex-col justify-end gap-3">
            <a className="btn btn-secondary self-start" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer">
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn-secondary self-start" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer">
              Get directions<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
