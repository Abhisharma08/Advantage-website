/** Public site origin used for canonicals, preview and absolute URLs. */
export function getServerSideURL(): string {
  const url = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  return url.replace(/\/+$/, '')
}
