import React from 'react'

import { EnquiryFormClient, type FormFieldDef } from '@/components/forms/EnquiryFormClient'
import { RichText } from '@/components/ui/RichText'
import { MapEmbedClient } from './MapEmbedClient'
import { Section, SectionHeading } from '@/components/ui/Section'
import { getForm, getGlobal, listServices, relationId } from '@/lib/cms/queries'
import { slugify } from '@/lib/routing/normalize'
import type { Service, SiteSetting } from '@/payload-types'
import type { BlockProps } from './types'

export function ContactList({
  settings,
  showHours = true,
  showWhatsApp = true,
}: {
  settings: SiteSetting
  showHours?: boolean
  showWhatsApp?: boolean
}) {
  const a = settings.address
  const address = [a?.street, [a?.locality, a?.postalCode].filter(Boolean).join(' – ')].filter(
    Boolean,
  )
  return (
    <dl className="space-y-6">
      {settings.phone ? (
        <div>
          <dt className="font-bold">Phone</dt>
          <dd>
            <a
              href={`tel:${settings.phone}`}
              className="link-text text-step-1"
              data-track="click_to_call"
              data-cta-location="contact-details"
            >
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
  whatsapp:
    'M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z',
} as const

/** Contact cards: tinted box, icon, small uppercase label, bold value. */
export function ContactCards({ settings }: { settings: SiteSetting }) {
  const items = [
    settings.email
      ? {
          key: 'mail' as const,
          label: 'Mail us',
          value: settings.email,
          href: `mailto:${settings.email}`,
          track: undefined,
        }
      : null,
    settings.phone
      ? {
          key: 'phone' as const,
          label: 'Our contact number',
          value: settings.phoneDisplay ?? settings.phone,
          href: `tel:${settings.phone}`,
          track: 'click_to_call',
        }
      : null,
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
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7 shrink-0 text-ink"
            >
              <path d={CARD_ICONS[it.key]} />
            </svg>
            <span className="border-l border-ink/15 pl-5">
              <span className="block text-step--1 font-medium uppercase tracking-[0.12em] text-stone">
                {it.label}
              </span>
              <span className="block text-step-1 font-semibold text-ink">{it.value}</span>
              {it.key === 'whatsapp' ? (
                <span className="sr-only"> (opens in a new tab)</span>
              ) : null}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const INFO_ICONS = {
  address: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  ...CARD_ICONS,
} as const

/** Contact-page info cards: alternating warm / green tints with hours. */
export function ContactInfoCards({ settings }: { settings: SiteSetting }) {
  const a = settings.address
  const hours = settings.hours?.length
    ? settings.hours.map((h) => `${h.label}, ${h.value}`).join(' · ')
    : null
  const cards = [
    a?.street
      ? {
          key: 'address' as const,
          title: 'Address',
          note: null,
          value: [a.street, [a.locality, a.postalCode].filter(Boolean).join(' – ')]
            .filter(Boolean)
            .join(', '),
          href: null,
          track: undefined,
        }
      : null,
    settings.phone
      ? {
          key: 'phone' as const,
          title: 'Phone',
          note: hours ? `Assistance hours: ${hours}` : null,
          value: settings.phoneDisplay ?? settings.phone,
          href: `tel:${settings.phone}`,
          track: 'click_to_call',
        }
      : null,
    settings.email
      ? {
          key: 'mail' as const,
          title: 'Email',
          note: hours ? `Assistance hours: ${hours}` : null,
          value: settings.email,
          href: `mailto:${settings.email}`,
          track: undefined,
        }
      : null,
    settings.whatsapp
      ? {
          key: 'whatsapp' as const,
          title: 'WhatsApp',
          note: hours ? `We are online: ${hours}` : null,
          value: settings.phoneDisplay ?? settings.whatsapp,
          href: `https://wa.me/${settings.whatsapp}${settings.whatsappMessage ? `?text=${encodeURIComponent(settings.whatsappMessage)}` : ''}`,
          track: 'click_whatsapp',
        }
      : null,
  ].filter((x): x is NonNullable<typeof x> => x !== null)
  return (
    <ul className="space-y-4">
      {cards.map((c, i) => (
        <li
          key={c.key}
          className={[
            'rounded-[var(--radius-sm)] px-6 py-5',
            i % 2 === 0 ? 'bg-[#fff6ef]' : 'bg-signal-tint',
          ].join(' ')}
        >
          <p className="flex items-center gap-3 font-semibold text-ink">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d={INFO_ICONS[c.key]} />
            </svg>
            {c.title}:
          </p>
          {c.note ? <p className="mt-2 text-step--1 text-body">{c.note}</p> : null}
          {c.href ? (
            <a
              href={c.href}
              className="mt-1 block text-step-1 font-semibold text-ink hover:text-signal hover:underline"
              {...(c.key === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(c.track ? { 'data-track': c.track, 'data-cta-location': 'contact-info' } : {})}
            >
              {c.value}
              {c.key === 'whatsapp' ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          ) : (
            <p className="mt-2 text-body">{c.value}</p>
          )}
        </li>
      ))}
    </ul>
  )
}

/** Server helper: props for the enquiry form client from a form definition. */
export async function enquiryFormProps(form: NonNullable<Awaited<ReturnType<typeof getForm>>>) {
  const offered = (form.services ?? []).map(relationId).filter((x): x is number => x !== null)
  const services = await listServices({ ids: offered.length ? offered : undefined, limit: 200 })
  const fields: FormFieldDef[] = (form.fields ?? []).map((f) => ({
    name: f.name as FormFieldDef['name'],
    label: f.label,
    required: Boolean(f.required),
    width: (f.width ?? 'full') as 'full' | 'half',
    placeholder: f.placeholder,
    options: (f.options ?? []).map((o) => o.label),
  }))
  return {
    formKey: form.key,
    fields,
    services: services.map((s) => s.title),
    submitLabel: form.submitLabel ?? 'Send enquiry',
    consentText: form.consentText,
  }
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
  const group =
    ctx.collection === 'services' && typeof (ctx.doc as Service).group === 'object'
      ? ((ctx.doc as Service).group as { key?: string }).key
      : undefined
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
  if (block.layout === 'formLeft') {
    // Contact page: label, heading, intro and form on the left; info cards right.
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {block.eyebrow ? <span className="eyebrow">{block.eyebrow}</span> : null}
            {block.heading ? <h2 id={id}>{block.heading}</h2> : null}
            {block.intro ? <p className="mt-3 text-body">{block.intro}</p> : null}
            <div className="mt-8 [&_button[type=submit]]:w-full">{formNode}</div>
          </div>
          {settings ? (
            <aside className="lg:col-span-5" aria-label="Contact details">
              <ContactInfoCards settings={settings} />
            </aside>
          ) : null}
        </div>
      </Section>
    )
  }

  return (
    <Section
      settings={{
        ...block.settings,
        background: block.settings?.background === 'muted' ? 'default' : block.settings?.background,
      }}
      labelledBy={id}
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className={settings ? 'lg:col-span-5' : 'lg:col-span-12'}>
          {block.eyebrow ? <span className="eyebrow">{block.eyebrow}</span> : null}
          <span aria-hidden="true" className="mb-5 block h-1.5 w-12 bg-route" />
          {block.heading ? (
            <h2
              id={id}
              className="text-[clamp(2rem,1.4rem+2.2vw,3.2rem)] leading-[1.08] tracking-[-0.015em]"
            >
              {block.heading}
            </h2>
          ) : null}
          {block.intro ? <p className="mt-4 text-step-1 text-stone">{block.intro}</p> : null}
          {settings ? (
            <div className="mt-8">
              <ContactCards settings={settings} />
            </div>
          ) : null}
        </div>
        <div className={settings ? 'lg:col-span-7' : 'lg:col-span-12'}>
          {/* Tinted form panel with white fields. */}
          <div className="rounded-[var(--radius-md)] bg-signal-tint p-6 ring-1 ring-route/30 sm:p-8 [&_input:not([type=checkbox])]:bg-white [&_select]:bg-white [&_textarea]:bg-white [&_button[type=submit]]:w-full">
            {formNode}
            <p className="mt-4 flex items-center justify-center gap-2 text-step--1 text-ink">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="currentColor"
              >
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
  const a = settings.address
  const address = [a?.street, [a?.locality, a?.postalCode].filter(Boolean).join(' – ')]
    .filter(Boolean)
    .join(', ')
  // “Find us” section: centred label, heading, address, map and two buttons.
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site text-center">
        <SectionHeading
          id={id}
          heading={block.heading}
          eyebrow={block.eyebrow}
          intro={block.intro}
          className="mb-6 md:mb-6"
        />
        {address ? <address className="not-italic text-body">{address}</address> : null}
        {block.showHours !== false && settings.hours?.length ? (
          <p className="mt-2 text-step--1 text-stone">
            {settings.hours.map((h) => `${h.label}: ${h.value}`).join(' · ')}
          </p>
        ) : null}
        {block.showMap && settings.address?.mapEmbedUrl ? (
          <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-paper ring-1 ring-rule sm:aspect-[16/7]">
            <iframe
              src={settings.address.mapEmbedUrl}
              title={`Map: ${settings.siteName} office in Google Maps`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : block.showMap && q ? (
          <div className="mt-8">
            <MapEmbedClient query={q} title={`Map: ${settings.siteName} office`} />
          </div>
        ) : null}
        {q ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Google Maps listing<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
