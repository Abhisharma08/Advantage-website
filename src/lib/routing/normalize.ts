/**
 * Path normalisation shared by the route registry, redirects, the public resolver
 * and the migration scripts.
 *
 * - `canonicalizePath` keeps the editor-chosen case (legacy URLs such as
 *   /blog/best-fos-agency-in-India must keep their published form) but removes
 *   trailing slashes, duplicate slashes, query strings and fragments, and decodes
 *   percent-encoding into Unicode so encoded/literal variants compare equal.
 * - `normalizedKey` is the case-insensitive lookup key, unique across the registry.
 */

export const RESERVED_PREFIXES = [
  '/admin',
  '/api',
  '/next',
  '/_next',
  '/healthz',
  '/sitemap.xml',
  '/robots.txt',
  '/favicon.ico',
  '/enquiry-received',
  '/media',
] as const

const MAX_PATH_LENGTH = 300

export class InvalidPathError extends Error {}

export function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function canonicalizePath(input: string): string {
  if (typeof input !== 'string') throw new InvalidPathError('Path must be a string')
  let value = input.trim()
  // Absolute URLs are reduced to their path component.
  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname
    } catch {
      throw new InvalidPathError('Invalid URL')
    }
  }
  value = value.split('#')[0]!.split('?')[0]!
  value = safeDecode(value)
  if (!value.startsWith('/')) value = `/${value}`
  value = value.replace(/\/{2,}/g, '/')
  if (value.length > 1) value = value.replace(/\/+$/, '')
  if (value === '') value = '/'

  const segments = value.split('/').slice(1)
  for (const segment of segments) {
    if (segment === '.' || segment === '..') throw new InvalidPathError('Path traversal segments are not allowed')
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f<>"`\\{}|^]/.test(value)) {
    throw new InvalidPathError('Path contains characters that are not allowed')
  }
  if (value.length > MAX_PATH_LENGTH) throw new InvalidPathError('Path is too long')
  return value
}

export function normalizedKey(input: string): string {
  return canonicalizePath(input).toLowerCase()
}

export function isReservedPath(input: string): boolean {
  const key = normalizedKey(input)
  return RESERVED_PREFIXES.some((prefix) => key === prefix || key.startsWith(`${prefix}/`))
}

/** Joins a parent path and slug into a canonical path. */
export function joinPath(...parts: Array<string | null | undefined>): string {
  const joined = parts
    .filter((p): p is string => typeof p === 'string' && p.length > 0)
    .map((p) => p.replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)
    .join('/')
  return canonicalizePath(`/${joined}`)
}

/** Percent-encodes each segment for use in an absolute URL (sitemap, canonical). */
export function encodePathForUrl(path: string): string {
  const canonical = canonicalizePath(path)
  if (canonical === '/') return '/'
  return canonical
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
}

/** Slug validation for editor-entered slugs (legacy mixed case is allowed). */
export const SLUG_PATTERN = /^[\p{L}\p{N}][\p{L}\p{N}\-—_.]*$/u

export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
}
