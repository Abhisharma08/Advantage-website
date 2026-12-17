/** Public site origin used for canonicals, preview and absolute URLs. */
export function getServerSideURL(): string {
  const url = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  return url.replace(/\/+$/, '')
}

/** Same-origin media URLs become relative (next/image local patterns); external (S3/CDN) URLs are kept. */
export function mediaSrc(url: string | null | undefined): string {
  if (!url) return ''
  const origin = getServerSideURL()
  if (url.startsWith(origin)) return url.slice(origin.length) || '/'
  try {
    const u = new URL(url)
    if (u.pathname.startsWith('/api/media/file/') && (u.hostname === 'localhost' || u.hostname === '127.0.0.1')) return u.pathname
  } catch {
    /* relative already */
  }
  return url
}
