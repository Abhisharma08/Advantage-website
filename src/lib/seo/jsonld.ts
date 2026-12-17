import type { Media, Post, Service, SiteSetting } from '@/payload-types'
import type { Crumb } from '@/components/ui/Breadcrumbs'
import { getServerSideURL } from '@/lib/url'
import { absoluteUrl } from './metadata'

const orgId = () => `${getServerSideURL()}/#organization`

function mediaUrl(m: unknown): string | undefined {
  if (!m || typeof m !== 'object') return undefined
  const url = (m as Media).url
  if (!url) return undefined
  return url.startsWith('http') ? url : `${getServerSideURL()}${url}`
}

/**
 * Organization / LocalBusiness from verified site settings only. Fields that are empty are
 * omitted — nothing is invented (no ratings, no reviews, no guessed geo).
 */
export function organizationJsonLd(site: SiteSetting): Record<string, unknown> {
  const type = site.schemaType ?? 'Organization'
  const a = site.address
  const hasAddress = Boolean(a?.street && a?.locality)
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': type === 'LocalBusiness' && !hasAddress ? 'Organization' : type,
    '@id': orgId(),
    name: site.siteName,
    url: `${getServerSideURL()}/`,
  }
  if (site.legalName) data.legalName = site.legalName
  if (site.description) data.description = site.description
  const logo = mediaUrl(site.logo)
  if (logo) data.logo = logo
  if (site.phone) data.telephone = site.phone
  if (site.email) data.email = site.email
  if (hasAddress) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: a!.street,
      addressLocality: a!.locality,
      ...(a!.region ? { addressRegion: a!.region } : {}),
      ...(a!.postalCode ? { postalCode: a!.postalCode } : {}),
      ...(a!.country ? { addressCountry: a!.country } : {}),
    }
  }
  if (site.marketsServed?.length) data.areaServed = site.marketsServed.map((m) => m.label)
  if (site.socialLinks?.length) data.sameAs = site.socialLinks.map((s) => s.url)
  if (site.foundingYear) data.foundingDate = String(site.foundingYear)
  return data
}

export function breadcrumbJsonLd(items: Crumb[]): Record<string, unknown> | null {
  if (items.length < 2) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: absoluteUrl(c.path) })),
  }
}

export function articleJsonLd(post: Post, site: SiteSetting): Record<string, unknown> {
  const author = typeof post.author === 'object' && post.author ? { '@type': 'Person', name: post.author.name } : { '@id': orgId() }
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title.slice(0, 110),
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(mediaUrl(post.coverImage) ? { image: [mediaUrl(post.coverImage)] } : {}),
    datePublished: post.publishedAt,
    ...(post.contentUpdatedAt ? { dateModified: post.contentUpdatedAt } : {}),
    author,
    publisher: { '@id': orgId(), name: site.siteName },
    mainEntityOfPage: absoluteUrl(post.path ?? '/'),
  }
}

export function serviceJsonLd(service: Service, site: SiteSetting): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    url: absoluteUrl(service.path ?? '/'),
    provider: { '@id': orgId(), name: site.siteName },
    ...(site.marketsServed?.length ? { areaServed: site.marketsServed.map((m) => m.label) } : {}),
    ...(typeof service.group === 'object' && service.group ? { category: service.group.name } : {}),
  }
}
