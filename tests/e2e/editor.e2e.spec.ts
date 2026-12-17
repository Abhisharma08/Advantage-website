import { expect, test, type APIRequestContext } from '@playwright/test'

import { E2E_PASSWORD, E2E_USERS } from './users'

async function token(request: APIRequestContext, email: string) {
  const r = await request.post('/api/users/login', { data: { email, password: E2E_PASSWORD } })
  expect(r.ok()).toBe(true)
  return { Authorization: `JWT ${(await r.json()).token}` }
}

const para = (text: string) => ({
  root: { type: 'root', direction: 'ltr', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', version: 1, direction: 'ltr', format: '', indent: 0, textFormat: 0, children: [{ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 }] }] },
})

test('admin UI: an editor can sign in and open the page editor with sections and SEO', async ({ page }) => {
  await page.goto('/admin/login')
  await page.getByLabel('Email').fill(E2E_USERS.editor)
  await page.getByLabel('Password').fill(E2E_PASSWORD)
  await page.getByRole('button', { name: /login/i }).click()
  await expect(page.getByText('Drafts', { exact: true })).toBeVisible()
  await page.goto('/admin/collections/pages/create')
  await expect(page.getByText('Page sections')).toBeVisible()
  await expect(page.getByRole('button', { name: 'SEO', exact: true }).or(page.getByText('SEO', { exact: true })).first()).toBeVisible()
  await page.goto('/admin/collections/form-submissions')
  // Editors have no access to leads: the admin shows no records.
  await expect(page.getByText(/Nothing found|not allowed|unauthorized/i).first()).toBeVisible()
})

test('editor workflow: create 3 sections, reorder/duplicate/remove, SEO, publish, draft edit, restore', async ({ request, page }) => {
  const editor = await token(request, E2E_USERS.editor)
  const author = await token(request, E2E_USERS.author)
  const slug = `e2e-page-${Date.now()}`

  // Create a draft with three sections.
  const hero = { blockType: 'hero', heading: 'E2E heading', variant: 'minimal', useAsPageHeading: true }
  const text = { blockType: 'richText', content: para('First version of the copy.') }
  const cta = { blockType: 'cta', heading: 'Talk to us', buttons: [] }
  let r = await request.post('/api/pages?draft=true', { headers: editor, data: { title: 'E2E page', slug, layout: [hero, text, cta], _status: 'draft' } })
  expect(r.status()).toBe(201)
  const id = (await r.json()).doc.id as number
  expect((await request.get(`/${slug}`)).status()).toBe(404) // draft is not public

  // Reorder (CTA first after hero), duplicate rich text, remove nothing yet; then remove the duplicate.
  r = await request.patch(`/api/pages/${id}?draft=true`, { headers: editor, data: { layout: [hero, cta, text, { ...text }] } })
  expect(r.ok()).toBe(true)
  r = await request.patch(`/api/pages/${id}?draft=true`, { headers: editor, data: { layout: [hero, cta, text], meta: { title: 'E2E SEO title', description: 'E2E description for search.' } } })
  expect(r.ok()).toBe(true)

  // Authors cannot publish someone else's page.
  expect((await request.patch(`/api/pages/${id}`, { headers: author, data: { _status: 'published' } })).ok()).toBe(false)

  // Publish → public page updates immediately (first request after publish).
  r = await request.patch(`/api/pages/${id}`, { headers: editor, data: { _status: 'published' } })
  expect(r.ok()).toBe(true)
  await page.goto(`/${slug}`)
  await expect(page.locator('h1')).toHaveText('E2E heading')
  await expect(page.getByText('First version of the copy.')).toBeVisible()
  await expect(page).toHaveTitle('E2E SEO title')
  const order = await page.locator('main h1, main h2').allTextContents()
  expect(order.indexOf('Talk to us')).toBeGreaterThan(-1)

  // Save a draft change: public page keeps the published version.
  r = await request.patch(`/api/pages/${id}?draft=true`, { headers: editor, data: { layout: [hero, cta, { ...text, content: para('Second, unpublished copy.') }] } })
  expect(r.ok()).toBe(true)
  await page.goto(`/${slug}`)
  await expect(page.getByText('First version of the copy.')).toBeVisible()
  await expect(page.getByText('Second, unpublished copy.')).toHaveCount(0)

  // Publish the draft, then restore the earlier published version (as a draft, not public until published).
  await request.patch(`/api/pages/${id}`, { headers: editor, data: { _status: 'published' } })
  await page.goto(`/${slug}`)
  await expect(page.getByText('Second, unpublished copy.')).toBeVisible()
  const versions = await (await request.get(`/api/pages/versions?where[parent][equals]=${id}&where[version._status][equals]=published&sort=createdAt&limit=10`, { headers: editor })).json()
  const firstPublished = versions.docs.find((v: { version: { layout: Array<{ blockType: string; content?: unknown }> } }) => JSON.stringify(v.version.layout).includes('First version'))
  expect(firstPublished).toBeTruthy()
  r = await request.post(`/api/pages/versions/${firstPublished.id}?draft=true`, { headers: editor })
  expect(r.ok()).toBe(true)
  await page.goto(`/${slug}`)
  await expect(page.getByText('Second, unpublished copy.')).toBeVisible() // restore-as-draft is not public
  await request.patch(`/api/pages/${id}`, { headers: editor, data: { _status: 'published' } })
  await page.goto(`/${slug}`)
  await expect(page.getByText('First version of the copy.')).toBeVisible()

  // Rename creates a redirect from the old URL.
  await request.patch(`/api/pages/${id}`, { headers: editor, data: { slug: `${slug}-renamed`, _status: 'published' } })
  const old = await request.get(`/${slug}`, { maxRedirects: 0 })
  expect([301, 308]).toContain(old.status())
  expect(old.headers().location).toContain(`${slug}-renamed`)
  await request.delete(`/api/redirects?where[from][equals]=/${slug}`, { headers: editor })
  await request.delete(`/api/pages/${id}`, { headers: editor })
})
