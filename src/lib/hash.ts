import { createHash } from 'node:crypto'

/** Keyed one-way hash for identifiers (client addresses, emails) used as rate-limit and dedupe keys. */
export function hashIdentifier(value: string): string {
  return createHash('sha256')
    .update(`${process.env.PAYLOAD_SECRET ?? ''}:${value}`)
    .digest('hex')
    .slice(0, 32)
}
