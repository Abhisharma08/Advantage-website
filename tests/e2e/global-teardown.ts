import config from '@payload-config'
import { getPayload } from 'payload'

import { E2E_USERS } from './users'

/** Removes E2E users, pages and leads so the dev database is left as imported. */
export default async function globalTeardown() {
  const payload = await getPayload({ config })
  const ctx = { disableRevalidate: true }
  await payload.delete({
    collection: 'pages',
    where: { slug: { like: 'e2e-' } },
    overrideAccess: true,
    context: ctx,
  })
  await payload.delete({
    collection: 'redirects',
    where: { from: { like: '/e2e-' } },
    overrideAccess: true,
    context: ctx,
  })
  const leads = await payload.find({
    collection: 'form-submissions',
    where: { email: { like: '@e2e.example' } },
    overrideAccess: true,
    limit: 100,
  })
  for (const l of leads.docs) {
    await payload.delete({
      collection: 'delivery-jobs',
      where: { submission: { equals: l.id } },
      overrideAccess: true,
    })
    await payload.delete({ collection: 'form-submissions', id: l.id, overrideAccess: true })
  }
  // Anything the test accounts created (including blank drafts that admin autosave makes when a
  // test opens a “create” screen), then the accounts themselves.
  const users = await payload.find({
    collection: 'users',
    where: { email: { in: Object.values(E2E_USERS) } },
    overrideAccess: true,
    limit: 20,
    depth: 0,
  })
  const ids = users.docs.map((u) => u.id)
  if (ids.length) {
    for (const collection of ['pages', 'posts', 'services', 'case-studies', 'media'] as const) {
      await payload.delete({
        collection,
        where: { createdBy: { in: ids } },
        overrideAccess: true,
        context: ctx,
      })
    }
  }
  await payload.delete({
    collection: 'users',
    where: { email: { in: Object.values(E2E_USERS) } },
    overrideAccess: true,
  })
  // Teardown runs outside Next.js: ask the site under test to drop cached routes/sitemap.
  const base = process.env.E2E_BASE_URL ?? 'http://localhost:3000'
  if (process.env.REVALIDATE_SECRET) {
    await fetch(`${base}/next/revalidate`, {
      method: 'POST',
      headers: { 'x-revalidate-secret': process.env.REVALIDATE_SECRET },
    }).catch(() => undefined)
  }
}
