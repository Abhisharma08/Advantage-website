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
        <div role="group" aria-label="Filter work by service" className="mb-8 flex flex-wrap gap-2">
          <FilterButton pressed={active === null} onClick={() => setActive(null)}>
            All work
          </FilterButton>
          {filters.map((f) => (
            <FilterButton key={f.id} pressed={active === f.id} onClick={() => setActive(f.id)}>
              {f.label}
            </FilterButton>
          ))}
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <ul
        className={[
          'grid gap-x-8 gap-y-12 sm:grid-cols-2',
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

function FilterButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={[
        'min-h-11 rounded-full border px-4 py-2 text-step--1 font-semibold',
        pressed ? 'border-ink bg-ink text-white' : 'border-rule bg-white text-ink hover:border-ink',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
