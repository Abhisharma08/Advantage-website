import { describe, expect, it } from 'vitest'

import { renderLlmsTxt, type LlmsData } from '@/lib/seo/llms'

const data = (over: Partial<LlmsData> = {}): LlmsData =>
  ({
    baseUrl: 'https://example.test',
    site: {
      siteName: 'Example Agency',
      description: 'An agency in Bengaluru.',
      email: 'hi@example.test',
      phoneDisplay: '+91-1',
      address: { street: '1 Main Rd', locality: 'Bengaluru' },
      hours: [],
    },
    seo: { aiCrawlers: 'allow' },
    groups: [
      { id: 1, name: 'Outdoor Ads', key: 'outdoor-ads', description: 'Ads in open spaces.' },
    ],
    services: [
      {
        id: 10,
        title: 'Metro Branding in India',
        navigationLabel: 'Metro Branding',
        summary: 'Your message, metro-wide impact',
        path: '/metro-advertising',
        group: 1,
      },
      { id: 11, title: 'Draftish', summary: 'x', path: null, group: 1 },
    ],
    pages: [
      { title: 'Home', path: '/', isHome: true, pageType: 'standard' },
      {
        title: 'About Us',
        path: '/about',
        isHome: false,
        pageType: 'standard',
        meta: { description: 'Who we are.' },
      },
      { title: 'Privacy Policy', path: '/privacy-policy', isHome: false, pageType: 'legal' },
      {
        title: 'Our Work',
        path: '/our-work',
        isHome: false,
        pageType: 'hub',
        meta: { description: 'Advan Integrated official website.' },
      },
    ],
    posts: [{ title: 'A [bracketed] title', path: '/blog/a', excerpt: 'word '.repeat(80) }],
    ...over,
  }) as unknown as LlmsData

describe('llms.txt', () => {
  const txt = renderLlmsTxt(data())

  it('follows the llms.txt structure: H1 title, summary quote, then sections', () => {
    expect(txt.startsWith('# Example Agency\n\n> An agency in Bengaluru.\n')).toBe(true)
    expect(txt).toMatch(
      /\n## Services\n[\s\S]*\n### Outdoor Ads\n[\s\S]*\n## Company\n[\s\S]*\n## Recent articles\n[\s\S]*\n## Optional\n/,
    )
  })

  it('links published items with absolute URLs and skips items without a path', () => {
    expect(txt).toContain(
      '- [Metro Branding](https://example.test/metro-advertising): Your message, metro-wide impact',
    )
    expect(txt).not.toContain('Draftish')
    expect(txt).toContain('- [About Us](https://example.test/about): Who we are.')
    expect(txt).not.toContain('[Home]')
    expect(txt).toContain('- [Privacy Policy](https://example.test/privacy-policy)')
    expect(txt).toContain('- [Our Work](https://example.test/our-work)\n') // placeholder description dropped
  })

  it('keeps link text safe and descriptions short', () => {
    expect(txt).toContain('- [A bracketed title](https://example.test/blog/a): ')
    const note = txt
      .split('\n')
      .find((l) => l.includes('/blog/a'))!
      .split('): ')[1]!
    expect(note.length).toBeLessThanOrEqual(161)
    expect(note.endsWith('…')).toBe(true)
  })
})
