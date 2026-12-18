import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { adminCsp } from './src/lib/security/csp'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const mediaHost = process.env.S3_PUBLIC_URL ? new URL(process.env.S3_PUBLIC_URL) : null

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }]
    : []),
]

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // Trailing slashes are normalised by src/proxy.ts together with case, in a single redirect.
  skipTrailingSlashRedirect: true,
  images: {
    // Hosts whose image optimiser cannot fetch CMS-served files (AWS Amplify) set NEXT_IMAGE_UNOPTIMIZED=true:
    // the CMS already stores WebP renditions in four sizes, and components pick the right one.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === 'true',
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: mediaHost
      ? [
          {
            protocol: mediaHost.protocol.replace(':', '') as 'https' | 'http',
            hostname: mediaHost.hostname,
          },
        ]
      : [],
    formats: ['image/avif', 'image/webp'],
  },
  // Next.js maps /index to the root route before the CMS resolver runs, so this legacy
  // alias is handled here. All other redirects live in the CMS.
  async redirects() {
    return [{ source: '/index', destination: '/', permanent: true }]
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Public pages receive a per-request nonce policy from src/proxy.ts; these routes get the fixed one.
      ...['/admin', '/admin/:path*', '/api/:path*', '/next/:path*'].map((source) => ({
        source,
        headers: [{ key: 'Content-Security-Policy', value: adminCsp() }],
      })),
      {
        source: '/next/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  turbopack: { root: path.resolve(dirname) },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
