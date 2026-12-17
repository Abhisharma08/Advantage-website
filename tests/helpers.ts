import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import type { Post } from '@/payload-types'

let instance: Payload | null = null

export async function testPayload(): Promise<Payload> {
  if (!instance) instance = await getPayload({ config })
  return instance
}

const CTX = { disableRevalidate: true, allowHomeDelete: true }

/** Removes all content created by tests (idempotent). */
export async function resetContent(payload: Payload) {
  for (const collection of ['delivery-jobs', 'form-submissions', 'forms', 'redirects', 'route-registry', 'posts', 'services', 'case-studies', 'pages', 'testimonials', 'clients', 'users'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } }, overrideAccess: true, context: CTX })
  }
}

export async function makeUser(payload: Payload, role: 'admin' | 'editor' | 'author' | 'sales', email = `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}@test.local`) {
  const user = await payload.create({
    collection: 'users',
    data: { email, password: 'Test-password-123!', name: role, roles: [role], active: true },
    overrideAccess: true,
  })
  return { ...user, collection: 'users' as const }
}

export function lexicalText(text: string): Post['body'] {
  return {
    root: {
      type: 'root',
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
      children: [{ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }] }],
    },
  } as Post['body']
}

/** Asserts a Payload ValidationError on `field` whose detailed message matches `pattern`. */
export async function expectFieldError(promise: Promise<unknown>, field: string, pattern: RegExp) {
  try {
    await promise
  } catch (err) {
    const errors = ((err as { data?: { errors?: Array<{ path: string; message: string }> } }).data?.errors ?? []) as Array<{ path: string; message: string }>
    const match = errors.find((e) => e.path === field)
    if (!match) throw new Error(`Expected a validation error on "${field}", got: ${(err as Error).message}`)
    if (!pattern.test(match.message)) throw new Error(`Validation message "${match.message}" does not match ${pattern}`)
    return
  }
  throw new Error('Expected the operation to be rejected')
}
