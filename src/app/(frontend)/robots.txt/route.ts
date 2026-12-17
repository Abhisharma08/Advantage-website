import { getGlobal } from '@/lib/cms/queries'
import { indexingAllowed } from '@/lib/seo/metadata'
import { getServerSideURL } from '@/lib/url'

/** Production allows crawling of public pages; any other environment disallows everything. */
export async function GET() {
  const seo = await getGlobal('seo-settings')
  const body = indexingAllowed(seo)
    ? `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /next/\n\nSitemap: ${getServerSideURL()}/sitemap.xml\n`
    : `# Non-production or indexing disabled in SEO settings\nUser-agent: *\nDisallow: /\n`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=3600' } })
}

// Rendered per request from tagged, cached CMS data (always reflects the latest publish).
export const dynamic = 'force-dynamic'
