import type { Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { lexicalText, makeUser, resetContent, testPayload } from '../helpers'

let payload: Payload
const CTX = { disableRevalidate: true }

describe('access control & publishing workflow (PostgreSQL)', () => {
  let admin: Awaited<ReturnType<typeof makeUser>>
  let editor: Awaited<ReturnType<typeof makeUser>>
  let author: Awaited<ReturnType<typeof makeUser>>
  let sales: Awaited<ReturnType<typeof makeUser>>

  beforeAll(async () => {
    payload = await testPayload()
    await resetContent(payload)
    admin = await makeUser(payload, 'admin')
    editor = await makeUser(payload, 'editor')
    author = await makeUser(payload, 'author')
    sales = await makeUser(payload, 'sales')
  })
  afterAll(async () => resetContent(payload))

  it('anonymous users cannot read drafts', async () => {
    const draft = await payload.create({ collection: 'pages', data: { title: 'Secret draft', slug: 'secret-draft', _status: 'draft' }, overrideAccess: true, context: CTX })
    const anon = await payload.find({ collection: 'pages', where: { id: { equals: draft.id } }, overrideAccess: false })
    expect(anon.totalDocs).toBe(0)
    await expect(payload.findByID({ collection: 'pages', id: draft.id, overrideAccess: false })).rejects.toThrow()
    const asEditor = await payload.find({ collection: 'pages', where: { id: { equals: draft.id } }, overrideAccess: false, user: editor, draft: true })
    expect(asEditor.totalDocs).toBe(1)
  })

  it('authors can create drafts but cannot publish', async () => {
    const draft = await payload.create({ collection: 'posts', data: { title: 'Author draft', slug: 'author-draft', body: lexicalText('x'), displayType: 'insight', publishedAt: new Date().toISOString(), _status: 'draft' }, overrideAccess: false, user: author, context: CTX })
    expect(draft._status).toBe('draft')
    await expect(
      payload.create({ collection: 'posts', data: { title: 'Sneaky', slug: 'sneaky', body: lexicalText('x'), displayType: 'insight', publishedAt: new Date().toISOString(), _status: 'published' }, overrideAccess: false, user: author, context: CTX }),
    ).rejects.toThrow(/permission to publish/i)
    await expect(payload.update({ collection: 'posts', id: draft.id, data: { _status: 'published' }, overrideAccess: false, user: author, context: CTX })).rejects.toThrow(/permission to publish/i)
  })

  it('authors cannot unpublish published content, editors can publish', async () => {
    const doc = await payload.create({ collection: 'posts', data: { title: 'Editor post', slug: 'editor-post', body: lexicalText('x'), displayType: 'insight', publishedAt: new Date().toISOString(), _status: 'draft' }, overrideAccess: false, user: author, context: CTX })
    const published = await payload.update({ collection: 'posts', id: doc.id, data: { _status: 'published' }, overrideAccess: false, user: editor, context: CTX })
    expect(published._status).toBe('published')
    await expect(payload.update({ collection: 'posts', id: doc.id, data: { _status: 'draft' }, overrideAccess: false, user: author, context: CTX })).rejects.toThrow(/unpublish/i)
    const stored = await payload.findByID({ collection: 'posts', id: doc.id, overrideAccess: true })
    expect(stored._status).toBe('published')
    // A draft save by the author leaves the live version published.
    await payload.update({ collection: 'posts', id: doc.id, data: { title: 'Editor post (author edit)' }, draft: true, overrideAccess: false, user: author, context: CTX })
    const live = await payload.findByID({ collection: 'posts', id: doc.id, overrideAccess: false })
    expect(live.title).toBe('Editor post')
  })

  it('authors cannot edit other users’ documents', async () => {
    const other = await payload.create({ collection: 'posts', data: { title: 'Editor owned', slug: 'editor-owned', body: lexicalText('x'), displayType: 'insight', publishedAt: new Date().toISOString(), _status: 'draft' }, overrideAccess: false, user: editor, context: CTX })
    await expect(payload.update({ collection: 'posts', id: other.id, data: { title: 'hijack' }, overrideAccess: false, user: author, context: CTX })).rejects.toThrow()
  })

  it('only administrators can change roles or create users', async () => {
    await expect(payload.update({ collection: 'users', id: author.id, data: { roles: ['admin'] }, overrideAccess: false, user: author })).resolves.toMatchObject({ roles: ['author'] })
    await expect(payload.create({ collection: 'users', data: { email: 'x@test.local', password: 'Test-password-123!', name: 'x', roles: ['admin'] }, overrideAccess: false, user: editor })).rejects.toThrow()
    const promoted = await payload.update({ collection: 'users', id: author.id, data: { roles: ['editor'] }, overrideAccess: false, user: admin })
    expect(promoted.roles).toEqual(['editor'])
    await payload.update({ collection: 'users', id: author.id, data: { roles: ['author'] }, overrideAccess: true })
  })

  it('users cannot read other users (no enumeration)', async () => {
    const res = await payload.find({ collection: 'users', overrideAccess: false, user: author })
    expect(res.docs.map((u) => u.id)).toEqual([author.id])
    const anon = await payload.find({ collection: 'users', overrideAccess: false }).catch(() => ({ totalDocs: 0 }))
    expect(anon.totalDocs).toBe(0)
  })

  it('lead records are private; sales can update status only', async () => {
    const lead = await payload.create({
      collection: 'form-submissions',
      data: { leadId: 'ADV-TEST-1', dedupeKey: 'k1', name: 'Asha', email: 'asha@example.com', status: 'new', deliveryState: 'disabled' },
      overrideAccess: true,
    })
    await expect(payload.find({ collection: 'form-submissions', overrideAccess: false })).rejects.toThrow()
    await expect(payload.find({ collection: 'form-submissions', overrideAccess: false, user: editor })).rejects.toThrow()
    await expect(payload.create({ collection: 'form-submissions', data: { leadId: 'x', dedupeKey: 'x' }, overrideAccess: false })).rejects.toThrow()
    const seen = await payload.find({ collection: 'form-submissions', overrideAccess: false, user: sales })
    expect(seen.totalDocs).toBe(1)
    const updated = await payload.update({ collection: 'form-submissions', id: lead.id, data: { status: 'contacted', name: 'Changed' }, overrideAccess: false, user: sales })
    expect(updated.status).toBe('contacted')
    expect(updated.name).toBe('Asha')
  })

  it('unapproved testimonials and clients are not publicly readable', async () => {
    const t = await payload.create({ collection: 'testimonials', data: { quote: 'Great', attributionName: 'A', approvalStatus: 'pending' }, overrideAccess: true, context: CTX })
    const c = await payload.create({ collection: 'clients', data: { name: 'Pending Co', approvalStatus: 'pending' }, overrideAccess: true, context: CTX })
    expect((await payload.find({ collection: 'testimonials', where: { id: { equals: t.id } }, overrideAccess: false })).totalDocs).toBe(0)
    expect((await payload.find({ collection: 'clients', where: { id: { equals: c.id } }, overrideAccess: false })).totalDocs).toBe(0)
    await payload.update({ collection: 'clients', id: c.id, data: { approvalStatus: 'approved' }, overrideAccess: true, context: CTX })
    expect((await payload.find({ collection: 'clients', where: { id: { equals: c.id } }, overrideAccess: false })).totalDocs).toBe(1)
    // Authors cannot approve.
    await expect(payload.update({ collection: 'testimonials', id: t.id, data: { approvalStatus: 'approved' }, overrideAccess: false, user: author, context: CTX })).resolves.toMatchObject({ approvalStatus: 'pending' })
  })

  it('migration records and route registry are not publicly readable or writable', async () => {
    await expect(payload.find({ collection: 'migration-records', overrideAccess: false })).rejects.toThrow()
    await expect(payload.find({ collection: 'route-registry', overrideAccess: false })).rejects.toThrow()
    await expect(payload.create({ collection: 'route-registry', data: { path: '/x', normalizedKey: '/x', ownerCollection: 'pages', ownerId: '1' }, overrideAccess: false, user: admin })).rejects.toThrow()
  })
})
