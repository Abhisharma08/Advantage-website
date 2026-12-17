import config from '@payload-config'
import { getPayload } from 'payload'

import { E2E_USERS } from './users'

/** Removes E2E users, pages and leads so the dev database is left as imported. */
export default async function globalTeardown() {
  const payload = await getPayload({ config })
  const ctx = { disableRevalidate: true }
  await payload.delete({ collection: 'pages', where: { slug: { like: 'e2e-' } }, overrideAccess: true, context: ctx })
  await payload.delete({ collection: 'redirects', where: { from: { like: '/e2e-' } }, overrideAccess: true, context: ctx })
  const leads = await payload.find({ collection: 'form-submissions', where: { email: { like: '@e2e.example' } }, overrideAccess: true, limit: 100 })
  for (const l of leads.docs) {
    await payload.delete({ collection: 'delivery-jobs', where: { submission: { equals: l.id } }, overrideAccess: true })
    await payload.delete({ collection: 'form-submissions', id: l.id, overrideAccess: true })
  }
  await payload.delete({ collection: 'users', where: { email: { in: Object.values(E2E_USERS) } }, overrideAccess: true })
}
