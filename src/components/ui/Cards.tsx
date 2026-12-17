import Link from 'next/link'
import React from 'react'

import type { CaseStudy, Category, Client, Post, Service } from '@/payload-types'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { Media } from './Media'

export function formatDate(iso?: string | null) {
  if (!iso) return null
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso))
}

export function PostCard({ post, headingLevel = 3 }: { post: Pick<Post, 'title' | 'path' | 'excerpt' | 'coverImage' | 'publishedAt' | 'displayType' | 'categories' | 'client'>; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const cats = (post.categories ?? []).filter((c): c is Category => typeof c === 'object')
  return (
    <article className="group relative flex flex-col">
      <div className="overflow-hidden rounded-[var(--radius-md)] bg-rule">
        <Media media={post.coverImage} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" size="card" imgClassName="aspect-video h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
      </div>
      <div className="mt-4 flex flex-wrap gap-x-3 text-step--1 text-stone">
        {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
        {post.displayType === 'campaign' ? <span className="font-semibold text-signal-dark">Campaign story</span> : cats[0] ? <span>{cats[0].title}</span> : null}
      </div>
      <H className="mt-2 text-step-1">
        <Link href={encodePathForUrl(post.path ?? '/')} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {post.title}
        </Link>
      </H>
      {post.excerpt ? <p className="mt-2 line-clamp-3 text-stone">{post.excerpt}</p> : null}
    </article>
  )
}

export function ServiceRow({ service }: { service: Pick<Service, 'title' | 'navigationLabel' | 'summary' | 'path' | 'coverImage'> }) {
  return (
    <article className="group relative grid grid-cols-[5.5rem_1fr] gap-4 border-t border-rule py-5 sm:grid-cols-[8rem_1fr]">
      <Media media={service.coverImage} sizes="128px" size="thumbnail" imgClassName="aspect-square h-auto w-full rounded-[var(--radius-sm)] object-cover" />
      <div>
        <h3 className="text-step-1">
          <Link href={encodePathForUrl(service.path ?? '/')} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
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

export function workFromPost(p: Pick<Post, 'id' | 'title' | 'path' | 'excerpt' | 'coverImage' | 'client' | 'relatedServices' | 'publishedAt'>): WorkItem {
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

export function workFromCase(c: Pick<CaseStudy, 'id' | 'title' | 'path' | 'summary' | 'coverImage' | 'client' | 'relatedServices' | 'publishedAt'>): WorkItem {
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
  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-[var(--radius-md)] bg-rule">
        <Media media={item.cover as never} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" size="card" imgClassName="aspect-video h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
      </div>
      {item.clientName ? <p className="mt-4 text-step--1 font-semibold text-signal-dark">{item.clientName}</p> : null}
      <H className="mt-1 text-step-1">
        <Link href={encodePathForUrl(item.path)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4" data-track="view_case_study">
          {item.title}
        </Link>
      </H>
      {item.summary ? <p className="mt-2 line-clamp-2 text-stone">{item.summary}</p> : null}
    </article>
  )
}
