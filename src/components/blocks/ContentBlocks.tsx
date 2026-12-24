import React from 'react'

import { CMSLink } from '@/components/ui/CMSLink'
import { Icon } from '@/components/ui/Icon'
import { isMediaDoc, Media } from '@/components/ui/Media'
import { lexicalHeadings, RichText } from '@/components/ui/RichText'
import { Section, SectionHeading } from '@/components/ui/Section'
import { slugify } from '@/lib/routing/normalize'
import { mediaSrc } from '@/lib/url'
import type { BlockProps } from './types'

function RichTextCta({ block }: { block: BlockProps<'richText'>['block'] }) {
  if (!block.cta || !(block.cta.url || block.cta.reference)) return null
  return (
    <div className="mt-7">
      <CMSLink
        link={block.cta}
        appearance="primary"
        className="btn-more"
        data-cta-location="rich-text"
      />
    </div>
  )
}

/**
 * Long document (legal pages): an “On this page” contents list beside a readable text column.
 * The list is sticky on large screens and collapsible on small ones.
 */
function DocumentLayout({ block }: { block: BlockProps<'richText'>['block'] }) {
  const headings = lexicalHeadings(block.content)
  const body = (
    <div className="min-w-0">
      <RichText data={block.content} className="max-w-[72ch] [&_h2]:scroll-mt-28" />
      <RichTextCta block={block} />
    </div>
  )
  if (headings.length < 3) return <div className="mx-auto max-w-[72ch]">{body}</div>
  const list = (
    <ol className="space-y-1 text-step--1">
      {headings.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            className="block rounded-[var(--radius-sm)] px-3 py-1.5 text-body hover:bg-paper hover:text-ink"
          >
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  )
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
      <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
        <details className="rounded-[var(--radius-md)] bg-paper p-4 lg:hidden">
          <summary className="cursor-pointer font-semibold text-ink">On this page</summary>
          <div className="mt-3">{list}</div>
        </details>
        <div className="hidden border-l-2 border-route pl-3 lg:block">
          <p className="mb-2 px-3 font-semibold text-ink">On this page</p>
          {list}
        </div>
      </nav>
      {body}
    </div>
  )
}

export function RichTextBlock({ block }: BlockProps<'richText'>) {
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        {block.width === 'document' ? (
          <DocumentLayout block={block} />
        ) : (
          <div className={block.width === 'wide' ? 'mx-auto max-w-5xl' : 'measure mx-auto'}>
            <RichText data={block.content} className="checklist" />
            <RichTextCta block={block} />
          </div>
        )}
      </div>
    </Section>
  )
}

export function TextImageBlock({ block }: BlockProps<'textImage'>) {
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  const imageLeft = block.imagePosition === 'left'
  if (
    block.layout === 'bleed' &&
    isMediaDoc(block.media) &&
    !block.media.mimeType?.startsWith('video/')
  ) {
    // Photo fills its half of the section to the window edge; the text keeps to the page column.
    const pad = 'max(clamp(1.25rem,4vw,3rem),calc((100vw - 82rem) / 2 + 3rem))'
    return (
      <Section
        settings={{ ...block.settings, spacing: 'compact' }}
        labelledBy={id}
        className="!py-0"
      >
        <div className="grid lg:grid-cols-2">
          <div
            className={[
              'relative aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]',
              imageLeft ? '' : 'lg:order-2',
            ].join(' ')}
          >
            <div className="absolute inset-0">
              <Media
                media={block.media}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                size="feature"
                className="h-full w-full"
              />
            </div>
            <span
              aria-hidden="true"
              className={[
                'absolute bottom-0 h-1.5 w-1/3 bg-route lg:h-1/2 lg:w-1.5',
                imageLeft ? 'left-0 lg:right-0 lg:left-auto' : 'left-0',
              ].join(' ')}
            />
          </div>
          <div
            className="flex flex-col justify-center py-14 md:py-20"
            style={
              imageLeft
                ? { paddingLeft: 'clamp(1.5rem,5vw,5rem)', paddingRight: pad }
                : { paddingLeft: pad, paddingRight: 'clamp(1.5rem,5vw,5rem)' }
            }
          >
            {block.eyebrow ? (
              <p className="mb-3 font-semibold text-signal-dark">{block.eyebrow}</p>
            ) : null}
            <span aria-hidden="true" className="mb-5 block h-1.5 w-12 bg-route" />
            {block.heading ? (
              <h2
                id={id}
                className="text-[clamp(2rem,1.4rem+2.2vw,3.2rem)] leading-[1.08] tracking-[-0.015em]"
              >
                {block.heading}
              </h2>
            ) : null}
            <RichText
              data={block.body}
              className="checklist mt-6 max-w-[60ch] text-step-0 [&_p:first-child]:text-step-1 [&_p:first-child]:text-ink [.on-dark_&]:text-white/90"
            />
            <div className="mt-8">
              <CMSLink
                link={block.cta}
                appearance="primary"
                className="btn-more"
                data-cta-location="text-image"
              />
            </div>
          </div>
        </div>
      </Section>
    )
  }
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <div className={['md:col-span-6', imageLeft ? 'md:order-2' : ''].join(' ')}>
          {block.eyebrow ? (
            <p className="mb-3 font-semibold text-signal-dark">{block.eyebrow}</p>
          ) : null}
          {block.heading ? (
            <h2 id={id} className="text-step-3 [font-variation-settings:'wdth'_108]">
              {block.heading}
            </h2>
          ) : null}
          <RichText
            data={block.body}
            className="checklist mt-5 measure [.on-dark_&]:text-white/90"
          />
          <div className="mt-7">
            <CMSLink
              link={block.cta}
              appearance="primary"
              className="btn-more"
              data-cta-location="text-image"
            />
          </div>
        </div>
        <div className={['md:col-span-6', imageLeft ? 'md:order-1' : ''].join(' ')}>
          {!isMediaDoc(block.media) && block.aside ? (
            // Tinted side panel.
            <div className="checklist rounded-[var(--radius-md)] bg-signal-tint px-8 py-9 ring-1 ring-route/25 [&_p:first-child]:text-step-2 [&_p:first-child]:font-semibold [&_p:first-child]:text-ink">
              <RichText data={block.aside} />
            </div>
          ) : isMediaDoc(block.media) && block.media.mimeType?.startsWith('video/') ? (
            // Short campaign clip: muted loop; controls let visitors pause it.
            <video
              className="aspect-video w-full rounded-[var(--radius-md)] bg-night object-cover"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label={block.media.alt || block.heading || 'Campaign video'}
            >
              <source src={mediaSrc(block.media.url)} type={block.media.mimeType} />
            </video>
          ) : (
            <Media
              media={block.media}
              sizes="(min-width: 768px) 50vw, 100vw"
              size="feature"
              imgClassName="h-auto w-full rounded-[var(--radius-md)]"
            />
          )}
          {isMediaDoc(block.media) && block.media.caption ? (
            <p className="mt-2 text-step--1 text-stone">{block.media.caption}</p>
          ) : null}
        </div>
      </div>
    </Section>
  )
}

const COLS: Record<string, string> = {
  '2': 'md:grid-cols-2',
  '3': 'md:grid-cols-2 lg:grid-cols-3',
  '4': 'md:grid-cols-2 lg:grid-cols-4',
}

type FeatureItem = NonNullable<BlockProps<'featureList'>['block']['items']>[number]

/** Item icon: uploaded icon artwork, or one from the controlled icon set. */
function FeatureIcon({ item, tone }: { item: FeatureItem; tone: 'plain' | 'onGreen' | 'tile' }) {
  if (isMediaDoc(item.image) && (item.image.width ?? 999) <= 256) {
    if (tone === 'tile') {
      return (
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[var(--radius-md)] bg-ink">
          <Media media={item.image} sizes="40px" imgClassName="h-8 w-8 object-contain" alt="" />
        </span>
      )
    }
    return (
      <Media
        media={item.image}
        sizes="48px"
        imgClassName="h-11 w-11 shrink-0 object-contain"
        alt=""
      />
    )
  }
  if (item.icon) {
    if (tone === 'tile') {
      // Same navy tile as uploaded icon artwork, so mixed lists look consistent.
      return (
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[var(--radius-md)] bg-ink text-route">
          <Icon name={item.icon} className="h-7 w-7" />
        </span>
      )
    }
    return (
      <span className={tone === 'onGreen' ? 'text-white' : 'text-route'}>
        <Icon name={item.icon} className="h-10 w-10 shrink-0" />
      </span>
    )
  }
  return null
}

export function FeatureListBlock({ block }: BlockProps<'featureList'>) {
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  const items = block.items ?? []
  const hasSide = isMediaDoc(block.sideImage)
  const style = block.style ?? 'grid'

  // Green panel: two-column list on a green panel, white icons and text.
  if (style === 'panel') {
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div className="container-site">
          <SectionHeading id={id} heading={block.heading} eyebrow={block.eyebrow} />
          <ul className="grid gap-x-10 gap-y-7 rounded-[var(--radius-md)] bg-gradient-to-b from-[#3f9f17] to-signal px-6 py-8 text-white sm:px-10 md:grid-cols-2 md:py-10">
            {items.map((item, i) => (
              <li key={item.id ?? i} className="flex gap-5">
                <FeatureIcon item={item} tone="onGreen" />
                <div>
                  <h3 className="text-step-1 font-semibold text-white">{item.title}</h3>
                  {item.text ? <p className="mt-1 text-step--1 text-white">{item.text}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  }

  // Intro on the left, tinted cards (alternating green / warm) on the right — e.g. Mission & Vision.
  if (style === 'tintCards') {
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            {block.eyebrow ? <span className="eyebrow">{block.eyebrow}</span> : null}
            {block.heading ? <h2 id={id}>{block.heading}</h2> : null}
            <RichText data={block.intro} className="mt-5" />
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                className={[
                  'rounded-[var(--radius-md)] p-7',
                  i % 2 === 0
                    ? 'rounded-bl-[3rem] bg-signal-tint sm:self-start'
                    : 'bg-[#fff6ef] sm:mt-8',
                ].join(' ')}
              >
                <h3 className="text-step-1 font-semibold">{item.title}</h3>
                {item.text ? <p className="mt-2 text-body">{item.text}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  }

  // Cards with a green left edge beside a photo — e.g. Our Story.
  if (style === 'bordered') {
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div className="container-site">
          <SectionHeading id={id} heading={block.heading} eyebrow={block.eyebrow} />
          <div className={['grid gap-8', hasSide ? 'lg:grid-cols-2' : ''].join(' ')}>
            <ul className="space-y-5">
              {items.map((item, i) => (
                <li
                  key={item.id ?? i}
                  className="border-l-4 border-route bg-white px-6 py-6 shadow-[0_14px_36px_-26px_rgba(5,7,72,0.5)]"
                >
                  <h3 className="text-step-1 font-semibold">{item.title}</h3>
                  {item.text ? <p className="mt-3 text-body">{item.text}</p> : null}
                </li>
              ))}
            </ul>
            {hasSide ? (
              <Media
                media={block.sideImage}
                sizes="(min-width: 1024px) 45vw, 100vw"
                size="feature"
                imgClassName="h-full w-full rounded-[var(--radius-md)] object-cover"
              />
            ) : null}
          </div>
        </div>
      </Section>
    )
  }

  // Icon beside title and text.
  if (style === 'list') {
    return (
      <Section settings={block.settings} labelledBy={id}>
        <div
          className={[
            'container-site grid gap-12',
            hasSide ? 'lg:grid-cols-2 lg:items-center' : '',
          ].join(' ')}
        >
          <div>
            {block.eyebrow ? <span className="eyebrow">{block.eyebrow}</span> : null}
            {block.heading ? (
              <h2 id={id} className="text-step-3">
                {block.heading}
              </h2>
            ) : null}
            <RichText data={block.intro} className="mt-4 text-stone" />
            <ul
              className={['mt-8 grid gap-x-10 gap-y-6', hasSide ? '' : 'md:grid-cols-2'].join(' ')}
            >
              {items.map((item, i) => (
                <li key={item.id ?? i} className="flex gap-4">
                  <FeatureIcon item={item} tone="plain" />
                  <div>
                    <h3 className="text-step-1 font-semibold">{item.title}</h3>
                    {item.text ? (
                      <p className="mt-1 text-step--1 leading-relaxed text-body">{item.text}</p>
                    ) : null}
                    <div className="mt-2">
                      <CMSLink link={item.link} appearance="text" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {hasSide ? (
            <div className="lg:sticky lg:top-24">
              <Media
                media={block.sideImage}
                sizes="(min-width: 1024px) 45vw, 100vw"
                size="feature"
                imgClassName="h-auto w-full rounded-[var(--radius-md)]"
              />
            </div>
          ) : null}
        </div>
      </Section>
    )
  }

  // Default: grid of cards.
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className={['container-site', hasSide ? 'grid gap-12 lg:grid-cols-12' : ''].join(' ')}>
        <div className={hasSide ? 'lg:col-span-7' : ''}>
          <SectionHeading
            id={id}
            heading={block.heading}
            eyebrow={block.eyebrow}
            align={hasSide ? 'left' : 'center'}
            className="mb-0 md:mb-0"
          />
          <RichText
            data={block.intro}
            className={['mt-4 text-stone', hasSide ? '' : 'mx-auto max-w-3xl text-center'].join(
              ' ',
            )}
          />
          <ul
            className={[
              'mt-10 grid gap-x-10 gap-y-10',
              hasSide ? 'md:grid-cols-2' : (COLS[block.columns ?? '3'] ?? COLS['3']),
            ].join(' ')}
          >
            {items.map((item, i) => (
              <li
                key={item.id ?? i}
                className="border-t border-rule pt-6 [.on-dark_&]:border-white/25"
              >
                {isMediaDoc(item.image) && (item.image.width ?? 999) > 256 ? (
                  <Media
                    media={item.image}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    size="card"
                    imgClassName="mb-5 aspect-[4/3] h-auto w-full rounded-[var(--radius-sm)] object-cover"
                    alt=""
                  />
                ) : (
                  <div className="mb-5">
                    <FeatureIcon item={item} tone="tile" />
                  </div>
                )}
                <h3 className="text-step-1">{item.title}</h3>
                {item.text ? (
                  <p className="mt-2 text-stone [.on-dark_&]:text-white/80">{item.text}</p>
                ) : null}
                <div className="mt-3">
                  <CMSLink link={item.link} appearance="text" />
                </div>
              </li>
            ))}
          </ul>
        </div>
        {hasSide ? (
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Media
                media={block.sideImage}
                sizes="(min-width: 1024px) 40vw, 100vw"
                size="feature"
                imgClassName="h-auto w-full rounded-[var(--radius-md)]"
              />
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  )
}

export function ProcessBlock({ block }: BlockProps<'process'>) {
  const id = `h-${slugify(block.heading).slice(0, 40)}`
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <SectionHeading id={id} heading={block.heading} intro={block.intro} />
        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {(block.steps ?? []).map((step, i) => (
            <li key={step.id ?? i} className="relative pl-14">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 grid h-10 w-10 place-items-center rounded-full bg-signal font-bold text-white"
              >
                {i + 1}
              </span>
              <h3 className="text-step-1">{step.title}</h3>
              {step.description ? <p className="mt-2 text-stone">{step.description}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function FaqBlock({ block }: BlockProps<'faq'>) {
  const id = block.heading ? `h-${slugify(block.heading).slice(0, 40)}` : undefined
  return (
    <Section settings={block.settings} labelledBy={id}>
      <div className="container-site">
        <div className="measure">
          <SectionHeading id={id} heading={block.heading} className="mb-8 md:mb-8" />
          <div className="divide-y divide-rule border-y border-rule">
            {(block.items ?? []).map((item, i) => (
              <details key={item.id ?? i} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-bold text-step-1 [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="mt-1 text-signal transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <RichText data={item.answer} className="mt-3 text-ink/90" />
              </details>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

export function StatsBlock({ block }: BlockProps<'stats'>) {
  // Only verified statistics are rendered.
  const items = (block.items ?? []).filter((i) => i.verified && i.source)
  if (!items.length) return null
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        <SectionHeading heading={block.heading} />
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <div key={s.id ?? i}>
              <dt className="text-stone">{s.label}</dt>
              <dd className="mt-1 text-step-4 font-extrabold">
                {s.value}
                {s.unit ? <span className="text-step-2">{s.unit}</span> : null}
              </dd>
              <dd className="mt-1 text-step--1 text-stone">Source: {s.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

export function ComparisonTableBlock({ block }: BlockProps<'comparisonTable'>) {
  const cols = block.columns ?? []
  return (
    <Section settings={block.settings}>
      <div className="container-site">
        <SectionHeading heading={block.heading} className="mb-8 md:mb-8" />
        <div className="overflow-x-auto" role="region" aria-label={block.caption} tabIndex={0}>
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr>
                {cols.map((c, i) => (
                  <th
                    key={c.id ?? i}
                    scope="col"
                    className="border-b-2 border-ink px-4 py-3 font-bold"
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(block.rows ?? []).map((row, r) => (
                <tr key={row.id ?? r} className="border-b border-rule">
                  {cols.map((_, c) => {
                    const v = row.cells?.[c]?.value ?? ''
                    return c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-semibold">
                        {v}
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3">
                        {v}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}

export function ImageQuoteBlock({ block }: BlockProps<'imageQuote'>) {
  return (
    <Section settings={block.settings}>
      <figure className="container-site grid items-center gap-10 md:grid-cols-2">
        <Media
          media={block.media}
          sizes="(min-width: 768px) 50vw, 100vw"
          size="feature"
          imgClassName="h-auto w-full"
        />
        <div>
          {block.quote ? (
            <blockquote className="border-l-4 border-route pl-6 text-step-2 font-semibold">
              {block.quote}
            </blockquote>
          ) : null}
          {block.author ? (
            <figcaption className="mt-4 text-stone">
              {block.author}
              {block.source ? `, ${block.source}` : ''}
            </figcaption>
          ) : block.caption ? (
            <figcaption className="mt-4 text-stone">{block.caption}</figcaption>
          ) : null}
        </div>
      </figure>
    </Section>
  )
}

export function CampaignDetailsBlock({ block }: BlockProps<'campaignDetails'>) {
  return (
    <Section settings={block.settings}>
      <div className="container-site grid gap-10 md:grid-cols-12">
        <dl className="space-y-6 md:col-span-4">
          {block.objective ? (
            <div>
              <dt className="font-bold">Objective</dt>
              <dd className="mt-1 text-stone">{block.objective}</dd>
            </div>
          ) : null}
          {block.locations ? (
            <div>
              <dt className="font-bold">Locations</dt>
              <dd className="mt-1 text-stone">{block.locations}</dd>
            </div>
          ) : null}
          {block.formats?.length ? (
            <div>
              <dt className="font-bold">Formats</dt>
              <dd className="mt-1 text-stone">{block.formats.map((f) => f.label).join(', ')}</dd>
            </div>
          ) : null}
        </dl>
        <div className="md:col-span-8">
          <RichText data={block.execution} />
          {block.deliverables?.length ? (
            <>
              <h3 className="mt-8 text-step-1">Deliverables</h3>
              <ul className="prose-site mt-3">
                {block.deliverables.map((d, i) => (
                  <li key={d.id ?? i}>{d.label}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </Section>
  )
}

export function DividerBlock({ block }: BlockProps<'divider'>) {
  const size = block.size === 'sm' ? 'my-6' : block.size === 'lg' ? 'my-20' : 'my-12'
  return block.style === 'line' ? (
    <div className="container-site">
      <hr className={`${size} border-0 border-t border-rule`} />
    </div>
  ) : (
    <div className={size} aria-hidden="true" />
  )
}

export function CtaBlock({
  block,
  contact,
}: BlockProps<'cta'> & {
  contact?: {
    phone?: string | null
    phoneDisplay?: string | null
    whatsapp?: string | null
    email?: string | null
  } | null
}) {
  const id = `h-${slugify(block.heading).slice(0, 40)}`
  if (block.settings?.background === 'brand') {
    // Green call-to-action band: centred white heading and an outline pill.
    return (
      <section
        id={block.settings?.anchorId || undefined}
        aria-labelledby={id}
        className="py-10 md:py-14"
      >
        <div className="container-site">
          <div className="on-dark mx-auto max-w-3xl rounded-[var(--radius-md)] bg-gradient-to-b from-[#3f9f17] to-signal px-6 py-8 text-center text-white">
            <h2 id={id} className="text-step-2 font-medium text-white">
              {block.heading}
            </h2>
            {block.text ? <p className="mt-2 text-white">{block.text}</p> : null}
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {(block.buttons ?? []).map((b, i) => (
                <CMSLink
                  key={b.id ?? i}
                  link={b.link}
                  appearance="secondary"
                  className="btn-more text-white"
                  data-cta-location="cta-band"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }
  const dark = (block.settings?.background ?? 'dark') === 'dark'
  return (
    <section
      id={block.settings?.anchorId || undefined}
      aria-labelledby={id}
      className={[dark ? 'bg-ink text-white on-dark' : 'bg-signal-tint', 'py-16 md:py-20'].join(
        ' ',
      )}
    >
      <div className="container-site grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
          <h2 id={id} className="text-step-4">
            {block.heading}
          </h2>
          {block.text ? (
            <p className={['mt-4 text-step-1', dark ? 'text-white/85' : 'text-stone'].join(' ')}>
              {block.text}
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          {(block.buttons ?? []).map((b, i) => (
            <CMSLink
              key={b.id ?? i}
              link={b.link}
              data-cta-location="cta-band"
              className={dark && b.link?.appearance === 'secondary' ? 'text-white' : ''}
            />
          ))}
          {block.showContactShortcuts && contact ? (
            <>
              {contact.phone ? (
                <a
                  className="btn btn-secondary"
                  href={`tel:${contact.phone}`}
                  data-track="click_to_call"
                  data-cta-location="cta-band"
                >
                  Call {contact.phoneDisplay ?? contact.phone}
                </a>
              ) : null}
              {contact.whatsapp ? (
                <a
                  className="btn btn-secondary"
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="click_whatsapp"
                  data-cta-location="cta-band"
                >
                  WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </section>
  )
}
