import { getGlobal } from '@/lib/cms/queries'
import { getServerSideURL, mediaSrc } from '@/lib/url'

/** Browsers request /favicon.ico unprompted; serve the CMS favicon (Site settings → Identity). */
export async function GET() {
  const site = await getGlobal('site-settings')
  const url = typeof site.favicon === 'object' && site.favicon?.url ? mediaSrc(site.favicon.url) : null
  if (!url) return new Response(null, { status: 404 })
  return Response.redirect(new URL(url, getServerSideURL()), 308)
}

// Rendered per request from tagged, cached CMS data (always reflects the latest publish).
export const dynamic = 'force-dynamic'
