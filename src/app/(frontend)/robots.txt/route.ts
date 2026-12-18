import { getGlobal } from '@/lib/cms/queries'
import { indexingAllowed } from '@/lib/seo/metadata'
import { robotsTxt } from '@/lib/seo/robots'
import { getServerSideURL } from '@/lib/url'

export async function GET() {
  const seo = await getGlobal('seo-settings')
  const body = robotsTxt({
    indexable: indexingAllowed(seo),
    aiCrawlers: seo.aiCrawlers,
    baseUrl: getServerSideURL(),
  })
  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
    },
  })
}

// Rendered per request from tagged, cached CMS data (always reflects the latest publish).
export const dynamic = 'force-dynamic'
