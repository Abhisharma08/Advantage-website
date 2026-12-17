import Link from 'next/link'
import React from 'react'

import { encodePathForUrl } from '@/lib/routing/normalize'

export type Crumb = { label: string; path: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length < 2) return null
  return (
    <nav aria-label="Breadcrumb" className="text-step--1">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-stone">
        {items.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i < items.length - 1 ? (
              <>
                <Link href={encodePathForUrl(c.path)} className="underline-offset-4 hover:underline">
                  {c.label}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            ) : (
              <span aria-current="page" className="text-ink">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
