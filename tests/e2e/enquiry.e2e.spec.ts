import { expect, test } from '@playwright/test'

import { E2E_PASSWORD, E2E_USERS } from './users'

test('a visitor can send an enquiry; it is stored once and visible to sales only', async ({ page, request }) => {
  await page.goto('/contact?utm_source=e2e&utm_medium=test')
  const form = page.locator('form').filter({ has: page.getByRole('button', { name: 'Send enquiry' }) })
  await form.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(form.getByRole('alert')).toBeVisible() // client shows server field errors
  await expect(page.getByText(/is required/).first()).toBeVisible()

  await page.waitForTimeout(2600) // human fill-time threshold
  await form.getByLabel('Name').fill('E2E Visitor')
  await form.getByLabel('Company').fill('E2E Co')
  await form.getByLabel('Work email').fill('visitor@e2e.example')
  await form.getByLabel('Service').selectOption({ label: 'Metro Branding in India' })
  await form.getByLabel(/Campaign details/).fill('Testing the enquiry flow end to end.')
  await form.getByLabel(/I agree/).check()
  await form.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByRole('status')).toContainText('Enquiry sent')

  // Sales can see the lead (with attribution); editors and the public cannot.
  const login = async (email: string) => {
    const r = await request.post('/api/users/login', { data: { email, password: E2E_PASSWORD } })
    expect(r.ok()).toBe(true)
    return (await r.json()).token as string
  }
  const salesToken = await login(E2E_USERS.sales)
  const leads = await request.get('/api/form-submissions?where[email][equals]=visitor@e2e.example', { headers: { Authorization: `JWT ${salesToken}` } })
  const body = await leads.json()
  expect(body.totalDocs).toBe(1)
  expect(body.docs[0].utm.source).toBe('e2e')
  expect(body.docs[0].sourcePath).toBe('/contact')
  const editorToken = await login(E2E_USERS.editor)
  expect((await request.get('/api/form-submissions', { headers: { Authorization: `JWT ${editorToken}` } })).status()).toBe(403)
  expect((await request.get('/api/form-submissions')).status()).toBe(403)
})

test('the enquiry endpoint rejects cross-origin and malformed requests', async ({ request }) => {
  expect((await request.post('/api/enquiry', { headers: { origin: 'https://evil.example', 'content-type': 'application/json' }, data: {} })).status()).toBe(403)
  expect((await request.post('/api/enquiry', { headers: { 'content-type': 'text/plain' }, data: 'x' })).status()).toBe(415)
})
