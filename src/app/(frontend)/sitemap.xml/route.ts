import { getGlobal, listPublishedRoutes } from '@/lib/cms/queries'
import { absoluteUrl } from '@/lib/seo/metadata'
import { getServerSideURL } from '@/lib/url'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Sitemap from the published route registry: excludes noindex, drafts, redirects and utilities. */
export async function GET() {
  const [routes, site] = await Promise.all([listPublishedRoutes(), getGlobal('site-settings')])
  const urls = routes
    .filter((r) => r.published && !r.noindex)
    .map((r) => `<url><loc>${esc(absoluteUrl(r.path))}</loc>${r.lastModified ? `<lastmod>${new Date(r.lastModified).toISOString()}</lastmod>` : ''}</url>`)
  const profile = typeof site.corporateProfile === 'object' ? site.corporateProfile : null
  if (profile?.url) {
    const loc = profile.url.startsWith('http') ? profile.url : `${getServerSideURL()}${profile.url}`
    urls.push(`<url><loc>${esc(loc)}</loc>${profile.updatedAt ? `<lastmod>${new Date(profile.updatedAt).toISOString()}</lastmod>` : ''}</url>`)
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=3600' } })
}

// Rendered per request from tagged, cached CMS data (always reflects the latest publish).
export const dynamic = 'force-dynamic'
