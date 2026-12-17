import React from 'react'

import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs'
import { isMediaDoc, Media } from '@/components/ui/Media'

/** Template-level header used when the layout does not start with a Hero block. Always renders the page H1. */
export function PageHeader({ title, intro, media, crumbs, meta, children }: { title: string; intro?: string | null; media?: unknown; crumbs: Crumb[]; meta?: React.ReactNode; children?: React.ReactNode }) {
  const hasMedia = isMediaDoc(media)
  return (
    <header className="bg-white">
      <div className="container-site pt-8">
        <Breadcrumbs items={crumbs} />
      </div>
      <div className={['container-site grid gap-10 pt-8 pb-12 md:pb-16', hasMedia ? 'lg:grid-cols-12 lg:items-end' : ''].join(' ')}>
        <div className={hasMedia ? 'lg:col-span-6' : 'max-w-4xl'}>
          <span aria-hidden="true" className="mb-6 block h-1.5 w-16 bg-route" />
          <h1>{title}</h1>
          {meta ? <div className="mt-5 text-stone">{meta}</div> : null}
          {intro ? <p className="mt-6 measure text-step-1 text-stone">{intro}</p> : null}
          {children}
        </div>
        {hasMedia ? (
          <div className="lg:col-span-6">
            <Media media={media as never} priority sizes="(min-width: 1024px) 50vw, 100vw" size="feature" imgClassName="aspect-[4/3] h-auto w-full rounded-[var(--radius-sm)] object-cover" />
          </div>
        ) : null}
      </div>
    </header>
  )
}
