# Phase 1 — Discovery & architecture

Date: 2026-12-16 · Source: https://advanintegrated.in/

## 1. Compatibility matrix (verified against npm registry peer/engine ranges on 2026-12-16)

| Package | Pinned | Constraint checked |
|---|---|---|
| Node.js | 24.24.0 (`.nvmrc`, Docker image) | Payload engines `^22.23.5 \|\| ^24.22.3 \|\| >=26.13.1` |
| payload + all `@payloadcms/*` | 3.96.0 (identical) | latest stable 3.x |
| next | 16.4.6 | `@payloadcms/next@3.96.0` peer: `>=16.4.5 <17` (template pin) |
| react / react-dom | 19.2.9 | `@payloadcms/richtext-lexical` peer `~19.2.9` |
| PostgreSQL | 17 (Docker) | `@payloadcms/db-postgres` |
| TypeScript | 5.7.3, strict | template pin |
| pnpm | 10.34.10 | template engines `^9 \|\| ^10 \|\| ^11` |

Next.js was **not** upgraded beyond the Payload-supported range (16.5.x exists but is outside the official template pin).

## 2. Crawl

`pnpm migrate:crawl` (robots.txt: `Allow: /`, no disallow rules). Concurrency 2, 400 ms delay, 30 s timeout, 3 retries with exponential backoff, manual redirect recording.

| Metric | Count |
|---|---|
| Sitemap entries | 88 (87 HTML + 1 PDF) |
| URLs requested (sitemap + appendix + discovered links) | 97 |
| HTML 200 responses | 95 |
| Unique normalised HTML pages | 89 (40 services, 40 articles, 9 core) |
| Source redirects observed | `/Contact`, `/mall-activation-services/`, `/privacy-policy/`, `/experimental-marketing-agency-in-india/`, `/index` (all 301 → canonical) |
| Encoded/literal variant | `/blog/two-brands-…make%E2%80%94or-break%E2%80%94…` ≡ em-dash form (canonical uses literal em-dash) |
| Unresolved | `/index/Details` → 404 (broken “Details” link inside blog sidebar; not content) |
| Articles not in the old sitemap | discovered via blog listing (reconciled in `data/reports/migration-report.md`) |

Raw HTML is kept locally in `data/source/raw/` (git-ignored, re-creatable); the manifest is `data/source/crawl-manifest.json`; structured output is `data/source/extracted.json`.

## 3. Content mapping

| Source | Destination | Notes |
|---|---|---|
| `/` | `pages` (isHome) | Sections rebuilt as blocks; video hero, service hubs, work, logos, CTA |
| 40 root-level service URLs | `services` (root paths preserved) | 3 groups from the source menu: Retail Branding, Brand Activation, Outdoor Ads |
| `/brand-activation-services`, `/outdoor-advertising-agency-bangalore`, `/retail-branding-agency-in-india` | `services` + `service-groups.hub` | Hubs for their groups |
| `/services`, `/about`, `/our-work`, `/client`, `/contact`, `/blog` | `pages` | CMS blocks; listings query collections |
| `/privacy-policy`, `/terms-conditions` | `pages` (legal) | Source text, subject to client review |
| 40 `/blog/<slug>` articles | `posts` | Dates preserved; campaign stories flagged `displayType=campaign` and listed under Our Work at their original `/blog` URLs |
| Portfolio photos | `media` + gallery block | Alt text taken from the home page (more descriptive than `/our-work`) |
| 25 client logos | `clients` (approvalStatus = pending) | Public only after permission is confirmed |
| 3 home testimonials | `testimonials` (pending) | No verifiable company/role |
| About “Our Team” | **not imported publicly** | Spare-parts biographies + `@sparecare.in` emails (editorial exception §3) |
| Corporate profile PDF | `media` + `site-settings.corporateProfile` | |

## 4. Architecture decisions

1. **Single Next.js app** with Payload in `src/app/(payload)`; public site in `src/app/(frontend)`.
2. **Route registry** (`route-registry` collection, unique `normalizedKey`) owns every published content URL. A single optional catch-all resolver (`[[...segments]]`) resolves: exact route → case/encoding-equivalent route (301 to canonical) → redirect table → real 404. No competing catch-alls.
3. **Legacy paths are preserved exactly**, including mixed case (`/blog/best-fos-agency-in-India`). Lookups are case-insensitive; non-canonical variants 301 to the canonical form. Trailing slashes are removed by Next (308).
4. **Path changes** create a 301 that targets the *document* (not a path), so later renames never produce chains.
5. **Drafts/versions/autosave** on pages, services, posts, case studies. Live preview via `/next/preview` (session-authenticated, draft mode cookie, `no-store`, `noindex`).
6. **Publishing control** enforced server-side: authors cannot publish/unpublish via any API (beforeChange + post-write main-document check that rolls back).
7. **Caching**: pages render per request; published queries use `unstable_cache` with tags; hooks call `revalidateTag(tag, { expire: 0 })` so the first request after publishing is fresh (a pre-rendered page cache served one stale response after publishing and was removed).
11. **Visual design** (2026-12-17, client request): aligned with the live advanintegrated.in look — Roboto, navy headings, brand green, tinted bands, photo title banners, transparent header over dark heroes, navy footer — rebuilt in this codebase (no template code copied). Text-bearing green uses #2e7d0f because the source green (#4abc1e) is 2.47:1 with white (fails WCAG AA); #4abc1e remains for accents. This supersedes the master prompt’s “content source, not visual template” instruction at the client’s explicit request.
8. **Leads**: `POST /api/enquiry` → zod validation against the form definition → honeypot/timing/optional Turnstile → rate limit → durable insert (dedupe key) → outbox jobs (email/webhook, disabled until configured) processed with bounded retries.
9. **Media**: local disk in development; S3-compatible adapter when `S3_BUCKET` is set. SVG is not accepted.
10. **No fabricated content**: unapproved testimonials, clients, team and metrics are stored but never publicly readable (access control, not UI hiding).

## 5. Open client questions (do not block local work)

See `docs/OPEN-QUESTIONS.md`.
