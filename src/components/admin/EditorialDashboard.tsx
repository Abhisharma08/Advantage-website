import Link from 'next/link'
import type { ServerProps } from 'payload'
import React from 'react'

import { hasRole } from '@/access'

/** Small editorial overview on the admin dashboard: drafts awaiting review, recent publications, opt-in lead counts. */
export async function EditorialDashboard({ payload, user }: ServerProps) {
  if (!user) return null
  const req = { user } as never
  const canSeeContent = hasRole(user as never, 'admin', 'editor', 'author')
  const canSeeLeads = hasRole(user as never, 'admin', 'sales')

  const [drafts, recent, newLeads, failedDeliveries] = await Promise.all([
    canSeeContent
      ? Promise.all(
          (['pages', 'services', 'posts', 'case-studies'] as const).map((collection) =>
            payload.count({ collection, where: { _status: { equals: 'draft' } }, overrideAccess: false, user, req }).then((r) => ({ collection, count: r.totalDocs })),
          ),
        )
      : Promise.resolve([]),
    canSeeContent
      ? payload.find({ collection: 'posts', where: { _status: { equals: 'published' } }, sort: '-updatedAt', limit: 5, depth: 0, overrideAccess: false, user, select: { title: true, path: true, updatedAt: true } })
      : Promise.resolve(null),
    canSeeLeads ? payload.count({ collection: 'form-submissions', where: { status: { equals: 'new' } }, overrideAccess: false, user }) : Promise.resolve(null),
    canSeeLeads ? payload.count({ collection: 'delivery-jobs', where: { status: { in: ['failed', 'dead'] } }, overrideAccess: false, user }) : Promise.resolve(null),
  ])

  const card: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: '16px 20px', background: 'var(--theme-elevation-0)' }
  return (
    <section aria-label="Editorial overview" style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: 32 }}>
      {canSeeContent && (
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Drafts</h3>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {drafts.map((d) => (
              <li key={d.collection}>
                <Link href={`/admin/collections/${d.collection}?where[_status][equals]=draft`}>{d.collection}</Link>: {d.count}
              </li>
            ))}
          </ul>
        </div>
      )}
      {recent && (
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Recently updated articles</h3>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {recent.docs.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/collections/posts/${p.id}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {newLeads && (
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Leads</h3>
          <p style={{ margin: 0 }}>
            <Link href="/admin/collections/form-submissions?where[status][equals]=new">{newLeads.totalDocs} new</Link>
            {failedDeliveries && failedDeliveries.totalDocs > 0 ? (
              <>
                {' · '}
                <Link href="/admin/collections/delivery-jobs?where[status][in]=failed,dead">{failedDeliveries.totalDocs} delivery problems</Link>
              </>
            ) : null}
          </p>
        </div>
      )}
    </section>
  )
}
