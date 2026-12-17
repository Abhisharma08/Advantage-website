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
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {block.heading ? <h2 id={id} className="text-step-3">{block.heading}</h2> : null}
          {block.intro ? <p className="mt-3 measure text-stone">{block.intro}</p> : null}
          <div className="mt-8">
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
          </div>
        </div>
        {settings ? (
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <div className="border-t-4 border-route pt-6">
              <ContactList settings={settings} />
            </div>
          </aside>
        ) : null}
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
