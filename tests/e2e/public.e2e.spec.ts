import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const TEMPLATES = [
  '/',
  '/services',
  '/metro-advertising',
  '/our-work',
  '/blog',
  '/blog/metro-branding-bengaluru',
  '/contact',
  '/about',
]

test.describe('public site', () => {
  for (const path of TEMPLATES) {
    test(`${path} renders with one H1, metadata and no serious a11y violations`, async ({
      page,
    }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page).toHaveTitle(/.+/)
      expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toMatch(
        /^https?:\/\//,
      )
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)
      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      const serious = axe.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical',
      )
      expect(serious.map((v) => `${v.id}: ${v.nodes.length} nodes`)).toEqual([])
    })
  }

  test('legacy variants redirect once to the canonical URL; unknown paths are 404', async ({
    request,
  }) => {
    for (const [from, to] of [
      ['/Contact', '/contact'],
      ['/mall-activation-services/', '/mall-activation-services'],
      ['/index', '/'],
      ['/About/', '/about'],
      ['/BLOG/BEST-FOS-AGENCY-IN-INDIA', '/blog/best-fos-agency-in-India'],
    ]) {
      const r = await request.get(from!, { maxRedirects: 0 })
      expect([301, 308]).toContain(r.status())
      expect(new URL(r.headers().location!, 'http://x').pathname).toBe(to)
    }
    const nf = await request.get('/definitely-not-a-page', { maxRedirects: 0 })
    expect(nf.status()).toBe(404)
  })

  test('sitemap lists canonical routes and robots blocks non-production', async ({ request }) => {
    const sm = await request.get('/sitemap.xml')
    expect(sm.status()).toBe(200)
    const xml = await sm.text()
    expect(xml).toContain('/metro-advertising</loc>')
    expect(xml).toContain('/blog/best-fos-agency-in-India</loc>')
    expect(xml).not.toContain('/admin')
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toMatch(/Disallow: \//)
  })

  test('structured data is valid JSON with the verified organisation', async ({ page }) => {
    await page.goto('/')
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
    const parsed = blocks.map((b) => JSON.parse(b))
    expect(JSON.stringify(parsed)).toContain('AD Vantage Integrated Marketing')
    expect(JSON.stringify(parsed)).not.toMatch(/aggregateRating|review/i)
    await page.goto('/blog/metro-branding-bengaluru')
    const article = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .map((b) => JSON.parse(b))
      .flat()
    expect(article.some((d: { '@type'?: string }) => d['@type'] === 'BlogPosting')).toBe(true)
  })

  test('services mega menu stays inside the viewport and is keyboard operable', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'desktop only')
    for (const width of [1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/metro-advertising')
      const button = page.getByRole('button', { name: 'Services' })
      await button.click()
      const panel = page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)
      await expect(panel).toBeVisible()
      const box = (await panel.boundingBox())!
      expect(box.x).toBeGreaterThanOrEqual(0)
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1)
      await expect(panel.getByRole('link', { name: 'Metro Branding' })).toHaveAttribute(
        'aria-current',
        'page',
      )
      await expect(panel.getByRole('link', { name: /Explore retail branding/i })).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(panel).toBeHidden()
      await expect(button).toBeFocused()
      const navHeight = await page
        .locator('nav[aria-label="Main"]')
        .evaluate((n) => n.getBoundingClientRect().height)
      expect(navHeight).toBeLessThan(60) // top-level items stay on one line
    }
  })

  test('home hero slider is an accessible carousel', async ({ page }) => {
    await page.goto('/')
    const carousel = page
      .locator('[aria-roledescription="carousel"]')
      .filter({ has: page.getByRole('button', { name: 'Next slide' }) })
    await expect(carousel).toHaveCount(1)
    const slides = carousel.locator('[aria-roledescription="slide"]')
    expect(await slides.count()).toBeGreaterThan(1)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(slides.first()).toHaveAttribute('aria-hidden', 'false')
    await page.getByRole('button', { name: 'Next slide' }).click()
    await expect(slides.nth(1)).toHaveAttribute('aria-hidden', 'false')
    await expect(slides.first()).toHaveAttribute('inert', '')
    await expect(carousel.locator('[aria-live]').first()).toHaveAttribute('aria-live', 'polite')
    await page.getByRole('button', { name: 'Previous slide' }).click()
    await expect(slides.first()).toHaveAttribute('aria-hidden', 'false')
    // Manual slider: no rotation, so no pause control.
    await expect(page.getByRole('button', { name: /automatic slide show/ })).toHaveCount(0)
  })

  test('testimonials carousel is manual and accessible', async ({ page }) => {
    await page.goto('/')
    const carousel = page
      .locator('[aria-roledescription="carousel"]')
      .filter({ has: page.getByRole('button', { name: 'Next testimonial' }) })
    await expect(carousel).toHaveCount(1)
    const slides = carousel.locator('[aria-roledescription="slide"]')
    const count = await slides.count()
    expect(count).toBeGreaterThan(1)
    await expect(slides.first()).not.toHaveAttribute('inert', '')
    // Never advances on its own.
    await page.waitForTimeout(1500)
    await expect(slides.first()).not.toHaveAttribute('inert', '')
    await carousel.getByRole('button', { name: 'Next testimonial' }).click()
    await expect(slides.nth(1)).not.toHaveAttribute('inert', '')
    await expect(slides.first()).toHaveAttribute('inert', '')
    await carousel.getByRole('button', { name: 'Previous testimonial' }).click()
    await carousel.getByRole('button', { name: 'Previous testimonial' }).click()
    await expect(slides.nth(count - 1)).not.toHaveAttribute('inert', '') // wraps around
    await expect(carousel.locator('[aria-live]')).toHaveAttribute('aria-live', 'polite')
  })

  test('our work: the service filter narrows the list and can be reset', async ({ page }) => {
    await page.goto('/our-work')
    const filter = page.getByLabel('Show work for')
    const cards = page.locator('main ul li article')
    const total = await cards.count()
    expect(total).toBeGreaterThan(1)
    const options = await filter.locator('option').allTextContents()
    expect(options[0]).toBe('All services')
    await filter.selectOption({ label: options[1]! })
    const filtered = await cards.count()
    expect(filtered).toBeGreaterThan(0)
    expect(filtered).toBeLessThanOrEqual(total)
    await expect(page.getByText(new RegExp(`^${filtered} projects?$`))).toBeVisible()
    await filter.selectOption({ label: 'All services' })
    await expect(cards).toHaveCount(total)
  })

  test('files from the previous website redirect to the media library', async ({ request }) => {
    const res = await request.get('/images/Corporate-Profile-AD-Vantage-V11.2025.pdf', {
      maxRedirects: 0,
    })
    expect(res.status()).toBe(301)
    const location = res.headers()['location'] ?? ''
    expect(location).toContain('/api/media/file/')
    const file = await request.get(location)
    expect(file.status()).toBe(200)
    expect(file.headers()['content-type']).toContain('pdf')
    expect((await request.get('/images/no-such-file.webp', { maxRedirects: 0 })).status()).toBe(404)
  })

  test('mobile menu is keyboard operable', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Menu' })
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('navigation', { name: 'Main (mobile)' })).toBeVisible()
    const mobileNav = page.getByRole('navigation', { name: 'Main (mobile)' })
    await mobileNav.locator('summary', { hasText: 'Services' }).click()
    await mobileNav.locator('summary', { hasText: 'Outdoor Ads' }).click()
    await expect(mobileNav.getByRole('link', { name: 'Metro Branding' })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Main (mobile)' })).toBeHidden()
    await expect(button).toBeFocused()
  })

  test('preview requires an authenticated editor', async ({ request }) => {
    const r = await request.get('/next/preview?collection=pages&id=1', { maxRedirects: 0 })
    expect(r.status()).toBe(401)
  })
})
