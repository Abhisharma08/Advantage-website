import type { Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { expectFieldError, lexicalText, resetContent, testPayload } from '../helpers'

let payload: Payload
const CTX = { disableRevalidate: true }

const registry = async (key: string) => (await payload.find({ collection: 'route-registry', where: { normalizedKey: { equals: key } }, overrideAccess: true })).docs[0]

describe('route registry & redirects (PostgreSQL)', () => {
  beforeAll(async () => {
    payload = await testPayload()
    await resetContent(payload)
  })
  afterAll(async () => resetContent(payload))

  it('registers published routes with exact legacy case and claims ownership', async () => {
    const svc = await payload.create({ collection: 'services', data: { title: 'Metro', slug: 'metro-advertising', summary: 's', _status: 'published' }, overrideAccess: true, context: CTX })
    const post = await payload.create({ collection: 'posts', data: { title: 'FOS', slug: 'best-fos-agency-in-India', body: lexicalText('x'), displayType: 'insight', publishedAt: new Date().toISOString(), _status: 'published' }, overrideAccess: true, context: CTX })
    expect(svc.path).toBe('/metro-advertising')
    expect(post.path).toBe('/blog/best-fos-agency-in-India')
    expect((await registry('/blog/best-fos-agency-in-india'))?.path).toBe('/blog/best-fos-agency-in-India')
    expect((await registry('/metro-advertising'))?.ownerCollection).toBe('services')
  })

  it('drafts do not enter the registry until published', async () => {
    await payload.create({ collection: 'pages', data: { title: 'Later', slug: 'later', _status: 'draft' }, overrideAccess: true, context: CTX })
    expect(await registry('/later')).toBeUndefined()
  })

  it('rejects a path already owned by another collection (case-insensitive)', async () => {
    await expectFieldError(payload.create({ collection: 'pages', data: { title: 'Clash', slug: 'Metro-Advertising', _status: 'published' }, overrideAccess: true, context: CTX }), 'slug', /already used/)
    await expectFieldError(payload.create({ collection: 'services', data: { title: 'Clash 2', slug: 'later', summary: 's', _status: 'draft' }, overrideAccess: true, context: CTX }), 'slug', /already claimed/)
  })

  it('rejects reserved system routes and unsafe slugs', async () => {
    await expectFieldError(payload.create({ collection: 'pages', data: { title: 'Admin', slug: 'admin', _status: 'published' }, overrideAccess: true, context: CTX }), 'slug', /reserved/)
    await expect(payload.create({ collection: 'services', data: { title: 'API', slug: 'api', summary: 's', _status: 'published' }, overrideAccess: true, context: CTX })).rejects.toThrow()
    await expect(payload.create({ collection: 'pages', data: { title: 'Bad', slug: '../etc', _status: 'published' }, overrideAccess: true, context: CTX })).rejects.toThrow()
  })

  it('renaming a published page creates a document-targeted 301 and frees nothing else', async () => {
    const page = await payload.create({ collection: 'pages', data: { title: 'Old', slug: 'old-name', _status: 'published' }, overrideAccess: true, context: CTX })
    await payload.update({ collection: 'pages', id: page.id, data: { slug: 'new-name', _status: 'published' }, overrideAccess: true, context: CTX })
    expect(await registry('/old-name')).toBeUndefined()
    expect((await registry('/new-name'))?.ownerId).toBe(String(page.id))
    const r = (await payload.find({ collection: 'redirects', where: { fromKey: { equals: '/old-name' } }, overrideAccess: true })).docs[0]
    expect(r).toMatchObject({ toType: 'reference', reason: 'pathChange', active: true })
    expect((r!.toReference as { value: number | { id: number } }).value).toSatisfy((v: number | { id: number }) => (typeof v === 'object' ? v.id : v) === page.id)
    // Renaming again keeps a single hop: the old redirect still targets the document.
    await payload.update({ collection: 'pages', id: page.id, data: { slug: 'newest-name', _status: 'published' }, overrideAccess: true, context: CTX })
    const redirects = await payload.find({ collection: 'redirects', where: { reason: { equals: 'pathChange' } }, overrideAccess: true })
    expect(redirects.docs.map((d) => d.from).sort()).toEqual(['/new-name', '/old-name'])
  })

  it('publishing content at a redirected path deactivates the redirect (content wins)', async () => {
    await payload.create({ collection: 'pages', data: { title: 'Reborn', slug: 'old-name', _status: 'published' }, overrideAccess: true, context: CTX })
    const r = (await payload.find({ collection: 'redirects', where: { fromKey: { equals: '/old-name' } }, overrideAccess: true })).docs[0]
    expect(r?.active).toBe(false)
  })

  it('unpublishing marks the route unpublished; deleting releases it', async () => {
    const page = await payload.create({ collection: 'pages', data: { title: 'Temp', slug: 'temp-page', _status: 'published' }, overrideAccess: true, context: CTX })
    await payload.update({ collection: 'pages', id: page.id, data: { _status: 'draft' }, overrideAccess: true, context: CTX })
    expect((await registry('/temp-page'))?.published).toBe(false)
    await payload.delete({ collection: 'pages', id: page.id, overrideAccess: true, context: CTX })
    expect(await registry('/temp-page')).toBeUndefined()
  })

  it('allows only one home page and protects it from deletion', async () => {
    const home = await payload.create({ collection: 'pages', data: { title: 'Home', slug: 'home', isHome: true, _status: 'published' }, overrideAccess: true, context: CTX })
    expect(home.path).toBe('/')
    await expect(payload.create({ collection: 'pages', data: { title: 'Home 2', slug: 'home-2', isHome: true, _status: 'published' }, overrideAccess: true, context: CTX })).rejects.toThrow()
    await expect(payload.delete({ collection: 'pages', id: home.id, overrideAccess: true, context: CTX })).rejects.toThrow(/cannot be deleted/)
  })

  it('nested pages derive their path from the parent', async () => {
    const parent = await payload.create({ collection: 'pages', data: { title: 'Industries', slug: 'industries', _status: 'published' }, overrideAccess: true, context: CTX })
    const child = await payload.create({ collection: 'pages', data: { title: 'Retail', slug: 'retail', parent: parent.id, _status: 'published' }, overrideAccess: true, context: CTX })
    expect(child.path).toBe('/industries/retail')
  })

  it('validates manual redirects: no loops, no chains, internal targets only', async () => {
    await payload.create({ collection: 'redirects', data: { from: '/a-old', toType: 'path', toPath: '/metro-advertising', reason: 'manual' }, overrideAccess: true, context: CTX })
    await expectFieldError(payload.create({ collection: 'redirects', data: { from: '/loop', toType: 'path', toPath: '/LOOP/' }, overrideAccess: true, context: CTX }), 'toPath', /itself/)
    await expectFieldError(payload.create({ collection: 'redirects', data: { from: '/b-old', toType: 'path', toPath: '/a-old' }, overrideAccess: true, context: CTX }), 'toPath', /chains/)
    await expectFieldError(payload.create({ collection: 'redirects', data: { from: '/c-old', toType: 'path', toPath: 'https://evil.example/' }, overrideAccess: true, context: CTX }), 'toPath', /internal/)
    await expect(payload.create({ collection: 'redirects', data: { from: '/admin', toType: 'path', toPath: '/x' }, overrideAccess: true, context: CTX })).rejects.toThrow()
    const dup = payload.create({ collection: 'redirects', data: { from: '/A-OLD/', toType: 'path', toPath: '/x' }, overrideAccess: true, context: CTX })
    await expect(dup).rejects.toThrow()
  })
})
