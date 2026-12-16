/** Boots Payload against the configured database and prints collection counts. */
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
for (const c of ['users', 'pages', 'services', 'posts', 'media', 'route-registry', 'redirects'] as const) {
  const { totalDocs } = await payload.count({ collection: c, overrideAccess: true })
  console.log(`${c}: ${totalDocs}`)
}
process.exit(0)
