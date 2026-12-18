import {
  getGlobal,
  listPages,
  listPosts,
  listServiceGroups,
  listServices,
  relationId,
} from '@/lib/cms/queries'
import { encodePathForUrl } from '@/lib/routing/normalize'
import { getServerSideURL } from '@/lib/url'
import type { Page, Post, SeoSetting, Service, ServiceGroup, SiteSetting } from '@/payload-types'

/** One line of Markdown text: collapses whitespace and neutralises link brackets. */
const line = (text: string | null | undefined) =>
  (text ?? '').replace(/\s+/g, ' ').replace(/[[\]]/g, '').trim()

/** Placeholder descriptions that say nothing about the page. */
const GENERIC = /^(advan integrated )?official website\.?$|^advan integrated official website\.?$/i

/** Shortens a description to about `max` characters, ending at a sentence or word boundary. */
function clip(text: string | null | undefined, max = 160): string {
  const t = line(text)
  if (GENERIC.test(t)) return ''
  if (t.length <= max) return t
  const cut = t.slice(0, max)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > max * 0.5) return cut.slice(0, sentence + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]$/, '')}…`
}

export type LlmsData = {
  site: SiteSetting
  seo: SeoSetting
  groups: ServiceGroup[]
  services: Service[]
  pages: Array<Pick<Page, 'title' | 'path' | 'isHome' | 'pageType' | 'meta'>>
  posts: Array<Pick<Post, 'title' | 'path' | 'excerpt'>>
  baseUrl: string
}

/** Published content for llms.txt (cached and revalidated on publish). */
export async function loadLlmsData(): Promise<LlmsData> {
  const [site, seo, groups, services, pages, posts] = await Promise.all([
    getGlobal('site-settings'),
    getGlobal('seo-settings'),
    listServiceGroups(),
    listServices({ limit: 200 }),
    listPages(),
    listPosts({ limit: 15 }),
  ])
  return { site, seo, groups, services, pages, posts: posts.docs, baseUrl: getServerSideURL() }
}

/**
 * llms.txt (https://llmstxt.org): a Markdown guide to the site for AI assistants, built from
 * published CMS content only (drafts, unapproved and hidden records never appear).
 */
export function renderLlmsTxt({
  site,
  seo,
  groups,
  services,
  pages,
  posts,
  baseUrl,
}: LlmsData): string {
  const link = (title: string, path: string, note?: string | null) => {
    const n = clip(note)
    return `- [${line(title)}](${baseUrl}${encodePathForUrl(path)})${n ? `: ${n}` : ''}`
  }
  const out: string[] = []
  out.push(`# ${line(site.siteName)}`, '')
  const summary = line(site.description || seo.defaultDescription || site.tagline)
  if (summary) out.push(`> ${summary}`, '')

  const a = site.address
  const facts = [
    a?.street
      ? `Address: ${line([a.street, a.locality, a.region, a.postalCode].filter(Boolean).join(', '))}`
      : null,
    site.phoneDisplay || site.phone ? `Phone: ${line(site.phoneDisplay || site.phone)}` : null,
    site.email ? `Email: ${line(site.email)}` : null,
    site.hours?.length
      ? `Hours: ${site.hours.map((h) => line(`${h.label} ${h.value}`)).join('; ')}`
      : null,
    `Website: ${baseUrl}`,
  ].filter(Boolean)
  out.push(...facts.map((f) => `- ${f}`), '')

  out.push('## Services', '')
  for (const g of groups) {
    const items = services.filter((s) => relationId(s.group) === g.id && s.path)
    if (!items.length) continue
    out.push(`### ${line(g.name)}`, '')
    if (g.description) out.push(clip(g.description, 280), '')
    out.push(...items.map((s) => link(s.navigationLabel || s.title, s.path!, s.summary)), '')
  }
  const ungrouped = services.filter((s) => !relationId(s.group) && s.path)
  if (ungrouped.length)
    out.push(
      '### Other services',
      '',
      ...ungrouped.map((s) => link(s.navigationLabel || s.title, s.path!, s.summary)),
      '',
    )

  const main = pages.filter((p) => p.path && !p.isHome && p.pageType !== 'legal')
  if (main.length)
    out.push('## Company', '', ...main.map((p) => link(p.title, p.path!, p.meta?.description)), '')

  const articles = posts.filter((p) => p.path)
  if (articles.length)
    out.push(
      '## Recent articles',
      '',
      ...articles.map((p) => link(p.title, p.path!, p.excerpt)),
      '',
    )

  const legal = pages.filter((p) => p.path && p.pageType === 'legal')
  out.push(
    '## Optional',
    '',
    ...legal.map((p) => link(p.title, p.path!)),
    link('Sitemap', '/sitemap.xml', 'every public page'),
    '',
  )
  return out.join('\n')
}
