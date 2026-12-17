import dns from 'node:dns'

import { Agent, fetch as undiciFetch } from 'undici'

/**
 * Fetch with optional DNS pinning for the source host (SOURCE_RESOLVE_IP), used only when the
 * local resolver cannot resolve the source domain. TLS is still verified against the hostname.
 */
const pinnedIp = process.env.SOURCE_RESOLVE_IP
const SOURCE_HOST = 'advanintegrated.in'

const agent = new Agent({
  connect: {
    lookup: (hostname, options, callback) => {
      if (pinnedIp && hostname === SOURCE_HOST) {
        if ((options as { all?: boolean }).all) return callback(null, [{ address: pinnedIp, family: 4 }] as never)
        return callback(null, pinnedIp, 4)
      }
      return dns.lookup(hostname, options, callback as never)
    },
  },
})

export const USER_AGENT = 'Mozilla/5.0 (compatible; ADVantageSiteMigration/1.0; authorised content migration)'

export async function sourceFetch(url: string, init: { timeoutMs?: number; redirect?: 'manual' | 'follow' } = {}) {
  return undiciFetch(url, {
    dispatcher: agent,
    redirect: init.redirect ?? 'follow',
    headers: { 'user-agent': USER_AGENT },
    signal: AbortSignal.timeout(init.timeoutMs ?? 60_000),
  })
}
