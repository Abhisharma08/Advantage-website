import config from '@payload-config'
import { getPayload } from 'payload'

import { E2E_PASSWORD, E2E_USERS } from './users'

export default async function globalSetup() {
  const payload = await getPayload({ config })
  for (const [role, email] of Object.entries(E2E_USERS)) {
    const existing = await payload.find({ collection: 'users', where: { email: { equals: email } }, overrideAccess: true })
    if (existing.docs[0]) {
      await payload.update({ collection: 'users', id: existing.docs[0].id, data: { password: E2E_PASSWORD, roles: [role as never], active: true, loginAttempts: 0, lockUntil: null }, overrideAccess: true })
    } else {
      await payload.create({ collection: 'users', data: { email, password: E2E_PASSWORD, name: `E2E ${role}`, roles: [role as never], active: true }, overrideAccess: true })
    }
  }
}
