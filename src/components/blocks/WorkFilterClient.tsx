'use client'

import React, { useMemo, useState } from 'react'

/**
 * Client-side filter for the work grid. Filter state is not reflected in the URL,
 * so filtered views never create additional indexable URLs.
 */
export function WorkFilterClient({
  filters,
  items,
}: {
  filters: Array<{ id: number; label: string }>
  items: Array<{ key: string; serviceIds: number[]; node: React.ReactNode }>
}) {
  const [active, setActive] = useState<number | null>(null)
  const shown = useMemo(
    () => (active === null ? items : items.filter((i) => i.serviceIds.includes(active))),
    [active, items],
  )
  return (
    <div>
      {filters.length > 1 ? (
        <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          <label htmlFor="work-filter" className="font-medium text-ink">
            Show work for
          </label>
          <select
            id="work-filter"
            value={active ?? ''}
            onChange={(e) => setActive(e.target.value ? Number(e.target.value) : null)}
            className="min-h-11 rounded-full border border-ink/20 bg-white py-2 pr-10 pl-4 text-ink"
          >
            <option value="">All services</option>
            {filters.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
          <p className="text-step--1 text-stone" aria-live="polite">
            {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      ) : null}
      <ul
        className={[
          'grid gap-x-8 gap-y-14 sm:grid-cols-2',
          items.length >= 3 ? 'lg:grid-cols-3' : '',
        ].join(' ')}
      >
        {shown.map((i) => (
          <li key={i.key}>{i.node}</li>
        ))}
      </ul>
    </div>
  )
}
