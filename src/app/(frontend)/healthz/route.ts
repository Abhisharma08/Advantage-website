import config from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

/** Liveness + readiness: confirms the app can reach PostgreSQL. No sensitive detail is returned. */
export async function GET() {
  const started = Date.now()
  try {
    const payload = await getPayload({ config })
    await payload.count({ collection: 'route-registry', overrideAccess: true })
    return Response.json({ status: 'ok', db: 'ok', ms: Date.now() - started }, { headers: { 'cache-control': 'no-store' } })
  } catch {
    return Response.json({ status: 'error', db: 'unreachable' }, { status: 503, headers: { 'cache-control': 'no-store' } })
  }
}
