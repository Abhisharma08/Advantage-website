import { describe, expect, it } from 'vitest'

import { AI_ANSWER_AGENTS, AI_TRAINING_AGENTS, robotsTxt } from '@/lib/seo/robots'

const base = 'https://example.test'
const blocked = (txt: string, agent: string) =>
  new RegExp(`User-agent: ${agent}\\nDisallow: /\\n`).test(txt)

describe('robots.txt', () => {
  it('blocks everything when the site is not indexable', () => {
    expect(robotsTxt({ indexable: false, baseUrl: base })).toBe(
      '# Non-production or indexing disabled in SEO settings\nUser-agent: *\nDisallow: /\n',
    )
  })

  it('allows public pages, hides private routes and search results, and lists the sitemap and llms.txt', () => {
    const txt = robotsTxt({ indexable: true, aiCrawlers: 'allow', baseUrl: base })
    for (const rule of [
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/',
      'Allow: /api/media/file/',
      'Disallow: /next/',
      'Disallow: /*?search=',
      `Sitemap: ${base}/sitemap.xml`,
      `${base}/llms.txt`,
    ])
      expect(txt).toContain(rule)
    expect(AI_TRAINING_AGENTS.some((a) => blocked(txt, a))).toBe(false)
  })

  it('can block AI training crawlers while keeping AI search', () => {
    const txt = robotsTxt({ indexable: true, aiCrawlers: 'blockTraining', baseUrl: base })
    expect(AI_TRAINING_AGENTS.every((a) => blocked(txt, a))).toBe(true)
    expect(AI_ANSWER_AGENTS.some((a) => blocked(txt, a))).toBe(false)
  })

  it('can block all AI crawlers (and stops advertising llms.txt)', () => {
    const txt = robotsTxt({ indexable: true, aiCrawlers: 'blockAll', baseUrl: base })
    expect([...AI_TRAINING_AGENTS, ...AI_ANSWER_AGENTS].every((a) => blocked(txt, a))).toBe(true)
    expect(txt).not.toContain('llms.txt')
  })
})
