import { getGlobal } from '@/lib/cms/queries'
import { loadLlmsData, renderLlmsTxt } from '@/lib/seo/llms'
import { indexingAllowed } from '@/lib/seo/metadata'

/** /llms.txt — AI-readable site guide. Served only where search indexing is allowed (production). */
export async function GET() {
  const seo = await getGlobal('seo-settings')
  if (!indexingAllowed(seo) || seo.aiCrawlers === 'blockAll') {
    return new Response('Not found\n', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    })
  }
  return new Response(renderLlmsTxt(await loadLlmsData()), {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
      'x-robots-tag': 'noindex',
    },
  })
}

// Rendered per request from tagged, cached CMS data (always reflects the latest publish).
export const dynamic = 'force-dynamic'
