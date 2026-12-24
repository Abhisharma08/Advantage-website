import Link from 'next/link'
import React from 'react'

import type { CaseStudy, Client, Post, Service } from '@/payload-types'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { isMediaDoc, Media } from './Media'

export function formatDate(iso?: string | null) {
  if (!iso) return null
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(iso))
}

export function PostCard({
  post,
  headingLevel = 3,
}: {
  post: Pick<
    Post,
    | 'title'
    | 'path'
    | 'excerpt'
    | 'coverImage'
    | 'publishedAt'
    | 'displayType'
    | 'categories'
    | 'client'
  >
  headingLevel?: 2 | 3
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const href = encodePathForUrl(post.path ?? '/')
  return (
    // Blog card: image, navy title, green “Posted on” date, excerpt, Read More pill.
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] bg-white shadow-[0_14px_36px_-22px_rgba(5,7,72,0.45)] ring-1 ring-rule">
      <Media
        media={post.coverImage}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        size="card"
        imgClassName="aspect-video h-auto w-full object-cover"
      />
      <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
        <H className="text-step-1 font-semibold leading-snug">
          <Link href={href} className="hover:text-signal hover:underline">
            {post.title}
          </Link>
        </H>
        {post.publishedAt ? (
          <p className="mt-2 text-step--1 font-medium text-signal">
            Posted on <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </p>
        ) : null}
        {post.excerpt ? <p className="mt-2 line-clamp-3 text-body">{post.excerpt}</p> : null}
        <div className="mt-auto pt-5">
          <Link
            href={href}
            className="btn btn-primary btn-more min-h-10 px-5 py-2 text-step--1"
            aria-label={`Read more: ${post.title}`}
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  )
}

/** Photo tile for a service (cover image, else banner); used on the services hub and service pages. */
export function ServiceTile({
  service,
  headingLevel = 3,
}: {
  service: Pick<
    Service,
    'title' | 'navigationLabel' | 'summary' | 'path' | 'coverImage' | 'bannerImage'
  >
  headingLevel?: 2 | 3
}) {
  const img =
    isMediaDoc(service.coverImage) && !service.coverImage.mimeType?.startsWith('video/')
      ? service.coverImage
      : service.bannerImage
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-ink">
        {isMediaDoc(img) ? (
          <div className="absolute inset-0">
            <Media
              media={img}
              fill
              sizes="(min-width: 1024px) 20rem, 50vw"
              size="card"
              className="h-full w-full"
              imgClassName="transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              alt=""
            />
          </div>
        ) : null}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1.5 w-0 bg-route transition-[width] duration-300 group-hover:w-1/3 motion-reduce:transition-none"
        />
      </div>
      <H className="mt-3 text-step-0 leading-snug sm:mt-4 sm:text-step-1">
        <Link
          href={encodePathForUrl(service.path ?? '/')}
          className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
        >
          {service.navigationLabel || service.title}
        </Link>
      </H>
      {service.summary ? (
        <p className="mt-1 hidden text-body sm:line-clamp-2">{service.summary}</p>
      ) : null}
    </article>
  )
}

export function ServiceRow({
  service,
}: {
  service: Pick<Service, 'title' | 'navigationLabel' | 'summary' | 'path' | 'coverImage'>
}) {
  return (
    <article className="group relative grid grid-cols-[5.5rem_1fr] gap-4 border-t border-rule py-5 sm:grid-cols-[8rem_1fr]">
      <Media
        media={service.coverImage}
        sizes="128px"
        size="thumbnail"
        imgClassName="aspect-square h-auto w-full rounded-[var(--radius-sm)] object-cover"
      />
      <div>
        <h3 className="text-step-1">
          <Link
            href={encodePathForUrl(service.path ?? '/')}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
          >
            {service.navigationLabel || service.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-stone">{service.summary}</p>
      </div>
    </article>
  )
}

export type WorkItem = {
  key: string
  title: string
  path: string
  summary?: string | null
  cover?: unknown
  clientName?: string | null
  serviceIds: number[]
  date?: string | null
}

export function workFromPost(
  p: Pick<
    Post,
    | 'id'
    | 'title'
    | 'path'
    | 'excerpt'
    | 'coverImage'
    | 'client'
    | 'relatedServices'
    | 'publishedAt'
  >,
): WorkItem {
  return {
    key: `posts:${p.id}`,
    title: p.title,
    path: p.path ?? '/',
    summary: p.excerpt,
    cover: p.coverImage,
    clientName: typeof p.client === 'object' && p.client ? (p.client as Client).name : null,
    serviceIds: (p.relatedServices ?? []).map((s) => (typeof s === 'object' ? s.id : s)),
    date: p.publishedAt,
  }
}

export function workFromCase(
  c: Pick<
    CaseStudy,
    | 'id'
    | 'title'
    | 'path'
    | 'summary'
    | 'coverImage'
    | 'client'
    | 'relatedServices'
    | 'publishedAt'
  >,
): WorkItem {
  return {
    key: `case-studies:${c.id}`,
    title: c.title,
    path: c.path ?? '/',
    summary: c.summary,
    cover: c.coverImage,
    clientName: typeof c.client === 'object' && c.client ? (c.client as Client).name : null,
    serviceIds: (c.relatedServices ?? []).map((s) => (typeof s === 'object' ? s.id : s)),
    date: c.publishedAt,
  }
}

export function WorkCard({ item, headingLevel = 3 }: { item: WorkItem; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  // The campaign graphic already carries its own headline, so the card adds only who it was for
  // and a short title; the summary lives on the campaign page.
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-[var(--radius-md)] bg-rule">
        <Media
          media={item.cover as never}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          size="card"
          imgClassName="aspect-video h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      {item.clientName ? (
        <p className="mt-4 text-step--1 font-medium text-signal [.on-dark_&]:text-route">
          {item.clientName}
        </p>
      ) : null}
      <H
        className={[
          'line-clamp-2 text-step-0 leading-snug font-medium tracking-normal',
          item.clientName ? 'mt-1' : 'mt-4',
        ].join(' ')}
      >
        <Link
          href={encodePathForUrl(item.path)}
          className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
          data-track="view_case_study"
        >
          {item.title}
        </Link>
      </H>
    </article>
  )
}
