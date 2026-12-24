# AD Vantage Integrated Marketing — website & CMS

The company website for https://advanintegrated.in, built on **Next.js 16 + Payload CMS 3 + PostgreSQL 17**. Every page, section, menu, contact detail, form and article is edited in the CMS at `/admin`; nothing on the public site is hard-coded.

**Status (18 December 2026):** built, tested and ready to deploy; not live yet. Hosting, domain and a few content approvals remain — see [Before go-live](#before-go-live).

## Contents

1. [At a glance](#at-a-glance)
2. [Tech stack](#tech-stack)
3. [Architecture](#architecture)
4. [Website structure](#website-structure)
5. [Content management](#content-management)
6. [Features](#features)
7. [Security](#security)
8. [Local setup](#local-setup)
9. [Loading the content](#loading-the-content)
10. [Commands](#commands)
11. [Project structure](#project-structure)
12. [Development workflow](#development-workflow)
13. [Testing and quality](#testing-and-quality)
14. [Configuration](#configuration)
15. [Deployment and operations](#deployment-and-operations)
16. [Before go-live](#before-go-live)
17. [Troubleshooting](#troubleshooting)
18. [Further documentation](#further-documentation)
19. [Licence and assets](#licence-and-assets)

## At a glance

| Item | Detail |
| --- | --- |
| Website (planned) | https://advanintegrated.in |
| CMS sign-in | `/admin` — the first account created on an empty database becomes the administrator |
| Repository | https://github.com/Abhisharma08/Advantage-website (branch `main`) |
| Content | 9 pages, 40 service pages in 3 groups, 40 blog articles and campaign stories, 25 client logos, 3 testimonials, 309 images and videos |
| URLs | All 89 existing page addresses work at the same path; case and trailing-slash variants redirect once |
| Quality | 57 integration/unit tests and 36 browser tests pass; Lighthouse 97–100 mobile, 100 desktop; accessibility 100; `pnpm audit` clean |

## Tech stack

The site is one Node.js application: Next.js renders the public pages and Payload CMS provides the admin and content API, both on one PostgreSQL database. All versions are pinned in `package.json` and `pnpm-lock.yaml` (every `@payloadcms/*` package on the same version).

| Layer | Technology | Version | Role |
| --- | --- | --- | --- |
| Runtime | Node.js | 24.24.0 (`.nvmrc`; 22 also supported) | Runs the application |
| Web framework | Next.js (App Router, Turbopack) | 16.4.6 | Rendering, routing, image optimisation, caching |
| UI library | React | 19.2.9 | Components |
| CMS | Payload CMS | 3.96.0 | Admin, content model, access control, REST + GraphQL API, jobs |
| Rich text | Payload Lexical editor | 3.96.0 | Article and section text |
| Database | PostgreSQL (`@payloadcms/db-postgres`) | 17 | Content, users, leads |
| Media storage | Local disk or any S3-compatible bucket (`@payloadcms/storage-s3`) | 3.96.0 | Images, video, PDFs |
| Styling | Tailwind CSS | 4.3 | Design tokens and layout |
| Typeface | Roboto via `next/font` (self-hosted) | — | Brand type |
| Image processing | sharp | 0.35.6 | WebP/AVIF renditions |
| Validation | zod | 4.6 | Form and input validation |
| Email | Nodemailer via `@payloadcms/email-nodemailer` | 3.96.0 | Lead notifications, password reset |
| Language | TypeScript (strict) | 5.7 | Whole codebase |
| Package manager | pnpm | 10.34 | Dependencies |
| Tests | Vitest 4.1, Playwright 1.63, axe-core, Lighthouse 13.9 | — | Integration, browser, accessibility, performance |
| Container | Docker (Node Alpine, non-root, health check) | — | Production image |
| CI | GitHub Actions (`.github/workflows/ci.yml`) | — | Lint, types, tests, build on every push |

## Architecture

```
Visitors (browsers, phones) ─┐
                             ├─▶ Reverse proxy / CDN (TLS, caching) ─▶ App container (Docker)
CMS editors (/admin) ────────┘                                         Next.js 16 + Payload CMS 3.96 on Node 24
                                                                         ├─ Public website: pages, sitemap.xml, robots.txt, llms.txt
                                                                         ├─ CMS admin and API: /admin, REST, GraphQL, draft preview
                                                                         └─ Job runner: lead delivery with retries
                                                                                │
                      ┌──────────────────────┬───────────────────────┬─────────┴──────────────┐
                      ▼                      ▼                       ▼                        ▼
               PostgreSQL 17          Media bucket (S3)        Email (SMTP)          CRM / n8n webhook
           content, users, leads    images, video, PDFs     lead notifications    optional lead delivery
```

- **Routing:** one catch-all route (`src/app/(frontend)/[[...segments]]`) resolves every public address through a route registry, so each document owns exactly one URL. `src/proxy.ts` runs before each page: it issues the Content-Security-Policy nonce and redirects case/trailing-slash variants to the canonical address in a single 308 hop.
- **Rendering and caching:** pages render on each request from a tagged data cache (`unstable_cache`). CMS hooks expire the affected tags on publish, unpublish, rename, delete and settings changes, so the first visit after publishing is always fresh.
- **Leads:** the enquiry endpoint stores every submission first, then a job delivers it by email and/or webhook with retries (outbox pattern).
- Cloudflare Turnstile and Google Analytics run in the visitor’s browser when configured.

## Website structure

| Area | Address | Built from |
| --- | --- | --- |
| Home | `/` | Video hero slider, What we do, About, Our Work, testimonials carousel, client logos, enquiry form |
| Services overview | `/services` | Group cards that jump to three chapters with photo tiles of every service |
| Service pages (40) | e.g. `/metro-advertising` | Photo hero, overview, sections, related work, “More in” tiles, quote form pre-set to the service |
| Service groups | Retail Branding (1), Brand Activation (14), Outdoor Ads (25) | Menus, tiles, breadcrumbs |
| Blog and campaign stories (40) | `/blog`, `/blog/<slug>`, `/blog/page/2`, `/blog?search=` | Listing with search; articles with sidebar and related services |
| About, Our Work, Clients, Contact | `/about`, `/our-work`, `/client`, `/contact` | CMS pages built from sections |
| Legal | `/privacy-policy`, `/terms-conditions` | Document layout with an “On this page” contents list |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Generated from published content |
| Internal | `/admin`, `/api/*`, `/next/*`, `/healthz` | CMS, API, preview and cache endpoints, health check |

The header has a services mega menu, a phone link and a “Request a quote” button that opens the enquiry form in a side panel. Unknown addresses return a real 404.

## Content management

Editors sign in at `/admin`. Pages, services, articles and case studies are assembled from 24 reusable section types that can be added, reordered, duplicated and removed. The editor’s handbook is [docs/EDITOR-GUIDE.md](docs/EDITOR-GUIDE.md).

### Collections and settings

| CMS area | Contains |
| --- | --- |
| Pages | Home, About, Our Work, Clients, Contact, Services, Blog, legal pages |
| Services, Service groups | 40 services in 3 groups: summary, cover and banner images, sections, related services and work |
| Posts, Categories | Blog articles and campaign stories |
| Case studies | Structured project write-ups (none published yet) |
| Clients, Testimonials, Team | Shown only when Approval status is *Approved* |
| Media | Images (resized automatically), videos, PDFs; alt text required for meaningful images |
| Forms, Form submissions, Delivery jobs | The enquiry form, the leads it collects, and their delivery attempts |
| Redirects | Old-to-new address rules (internal targets only) |
| Users | Accounts and roles |
| Header, Footer (globals) | Menus, mega menu, footer columns, legal links, quote button |
| Site settings (global) | Name, logos, favicon, contact details, address, hours, map embed link, social links, default banner |
| SEO settings (global) | Default title/description, share image, indexing switch, AI crawler policy, analytics (GTM or GA4), consent |
| Route registry, Migration records | Internal: URL ownership and import bookkeeping (not editable) |

### Section types (`src/blocks`)

Hero (banner, slider with video, full-bleed), Banner / call to action, Rich text (readable, wide or long document), Text and image, Feature list (grid, list, green panel, tinted cards, bordered cards), Process, FAQ, Statistics, Comparison table, Image with quote, Campaign details, Divider, Enquiry form, Contact details with map, Service cards (photo tiles, group index, rows, list, route map), Portfolio grid, Article feed, Testimonials (carousel, grid, list), Team grid, Related content, Gallery, Logo cloud, Video embed, Download card.

### Roles

| Role | Can do |
| --- | --- |
| Admin | Everything, including users, roles, settings, redirects and leads |
| Editor | Create, edit and publish all content; approve clients and testimonials |
| Author | Write drafts; edit only their own documents and uploads; change live content only as a draft; cannot publish or approve |
| Sales | Read and update leads (status and notes) only |

### Publishing workflow

1. Authors and editors write; changes autosave as drafts every 1.5 s.
2. **Preview** shows the draft in the real layout (editors only, `noindex`).
3. An editor publishes; the next visit shows it (cache cleared on publish).
4. Every save keeps a version (up to 50 per document) that can be compared and restored.
5. Renaming or moving a page creates a redirect from its old address automatically.

## Features

**Search engines and AI assistants**
- Per-page SEO title, description, share image and noindex, with defaults from SEO settings.
- Canonical URLs, Open Graph and structured data (LocalBusiness or Organization, Service, BlogPosting, BreadcrumbList).
- `/sitemap.xml` lists every published page; `/robots.txt` hides admin, API and search-result URLs.
- `/llms.txt` ([llmstxt.org](https://llmstxt.org)) gives AI assistants a summary, contact facts, every service, the main pages and the latest 15 articles.
- SEO settings → AI crawlers: allow all (default), block model training only, or block all.
- Indexing is off everywhere except production: `SITE_ALLOW_INDEXING=true` **and** SEO settings → *Allow indexing* are both required.

**Addresses and redirects** — the 89 existing addresses are preserved exactly (including legacy capitals such as `/blog/best-fos-agency-in-India`); variants redirect in one 308 hop with no chains or loops; CMS redirects only point inside the site.

**Enquiries and leads** — one enquiry form, used on the contact page, every service page (service pre-selected), the home page and the header quote panel. Each submission is stored first with a lead ID (e.g. `ADV-20261218-1A2B3C4D`), then delivered by email and/or webhook with up to 6 attempts. Double submissions are merged. Spam protection: honeypot, minimum fill time, rate limits, optional Turnstile. Email and webhook are off until configured. Webhook payload and details: [docs/LEADS-AND-ANALYTICS.md](docs/LEADS-AND-ANALYTICS.md).

**Analytics** — Google Tag Manager or GA4 (one, not both) from SEO settings; nothing loads before consent when consent is required. Events: `generate_lead`, `form_error`, `click_to_call`, `click_whatsapp`, `download_profile`, `view_case_study`. No personal data is ever sent.

**Media and video** — images become WebP/AVIF in four sizes (400, 768, 1280, 1920 px). The home showreel (242.5 MB original) ships as 9.1 MB (1280×720) for tablets/desktops and 4.3 MB (412×640 upright) for phones; the photo paints first and the video fades in; reduced-motion and data-saver visitors keep the photo.

**Performance and accessibility** — Lighthouse: performance 97–100 mobile, 100 desktop; accessibility 100; best practices 100; layout shift ≤ 0.001. Built to WCAG 2.2 AA: keyboard-operable menus and carousels, visible focus, checked contrast, reduced motion respected; axe scans report no serious or critical issues.

## Security

A penetration test on 18 December 2026 found no critical issues; every finding was fixed and covered by tests. Full detail: [docs/SECURITY.md](docs/SECURITY.md) and [docs/RUNBOOK.md §9](docs/RUNBOOK.md).

| Area | Control |
| --- | --- |
| Access control | Enforced server-side for the site, REST, GraphQL and the Local API (`src/access`); visitors read only published, approved content |
| Sign-in | 5 wrong passwords lock an account for 15 min; responses never reveal whether an account exists; deactivated users cannot sign in; 8-hour sessions |
| Throttling | Sign-in 20 per address / 15 min; password reset 5 per address / 15 min and 3 emails per account / hour; enquiries 5 per address and 60 site-wide / 10 min |
| Authors | Live content changes only as drafts; own documents and uploads only; edits to approval-gated records reset them to pending |
| Browser | Enforced CSP with a per-request nonce and `strict-dynamic` on public pages (`src/lib/security/csp.ts`); HSTS, frame, nosniff, referrer and permissions headers |
| Input | Unsafe link schemes never rendered; all input validated with zod; SVG/HTML uploads blocked; 50 MB upload cap |
| Cookies | HttpOnly, Secure, SameSite=Lax |
| Secrets | None in the repository; build secrets passed as BuildKit secrets |
| Infrastructure | Non-root container; database on a private network only |

Per-address limits need a reverse proxy that passes the visitor’s address (`TRUST_PROXY=true`). Limits are in memory: run one instance unless a shared store (e.g. Redis) is added. Run `pnpm audit` before each release.

## Local setup

Prerequisites: Node 24.24.0 (`nvm install`), pnpm 10 (`corepack enable`), Docker.

```bash
nvm use
pnpm install
cp .env.example .env            # set POSTGRES_PASSWORD, DATABASE_URL, PAYLOAD_SECRET, REVALIDATE_SECRET
docker compose up -d postgres   # PostgreSQL 17 on 127.0.0.1:5442 (+ advantage_test database for tests)
pnpm dev                        # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

- **First administrator:** open `/admin` on an empty database and create the first user; it becomes an administrator automatically. After that only administrators create users or change roles.
- **Schema in development:** Payload pushes schema changes to the dev database automatically. To mirror production, set `PAYLOAD_DB_PUSH=false` and use `pnpm migration:run`.
- **Optional local S3:** `docker compose --profile storage up -d` starts MinIO; set the `S3_*` variables.
- **Indexing locally:** `/robots.txt` disallows everything and `/llms.txt` returns 404 unless indexing is enabled — that is intentional for every non-production environment.

## Loading the content

The committed `data/source/extracted.json` holds the site’s structured content. To load it:

```bash
pnpm seed:bootstrap                # content without media binaries (fresh environments, CI)
# or, with media:
pnpm migrate:media:download        # download and verify media into data/source/media (git-ignored)
pnpm migrate:content:dry-run       # plan only → data/reports/import-dry-run.json
pnpm migrate:content               # idempotent import; records edited in the CMS are never overwritten (unless --force)
pnpm migrate:validate -- --base-url=http://localhost:3000   # checks every URL → data/reports/migration-report.md
```

Re-capturing the source (`pnpm migrate:crawl`, `pnpm migrate:extract`) is only needed to refresh it. If your network cannot resolve the source host, set `SOURCE_RESOLVE_IP`.

**Showreel video.** Originals over the download limit are skipped; make the web versions from an original with ffmpeg:

```bash
FFMPEG=/path/to/ffmpeg pnpm migrate:media:video         https://advanintegrated.in/images/ad-vantage-promo-vdo.mp4 <original.mp4>   # 1280×720, ~9 MB
FFMPEG=/path/to/ffmpeg pnpm migrate:media:video --phone https://advanintegrated.in/images/ad-vantage-promo-vdo.mp4 <original.mp4>   # 412×640, ~4 MB
pnpm migrate:content               # imports them and attaches them to the home hero
```

Scripts run outside Next.js: the importer purges the site cache via `POST /next/revalidate` when `REVALIDATE_SECRET` is set and the site is running.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server (Turbopack) |
| `pnpm build` / `pnpm start` | Production build (needs database access for the shared layout) / production server |
| `pnpm lint` / `pnpm typecheck` / `pnpm format` / `pnpm format:check` | ESLint, `tsc --noEmit`, Prettier |
| `pnpm test:int` | Unit + integration tests against the PostgreSQL **test** database (`TEST_DATABASE_URL`) |
| `pnpm test:e2e` | Playwright (desktop + mobile) with axe scans; set `E2E_BASE_URL` to test a running build |
| `pnpm test` | Integration + browser tests |
| `pnpm test:lighthouse` | Lighthouse mobile + desktop per template → `data/reports/lighthouse.md` |
| `pnpm generate:types` / `pnpm generate:importmap` | Regenerate `src/payload-types.ts` / the admin import map after schema changes |
| `pnpm migration:create <name>` / `migration:run` / `migration:status` | Database migrations (`src/migrations`, committed) |
| `pnpm migrate:crawl` / `migrate:extract` / `migrate:media:download` / `migrate:media:video` | Content source capture and media tools |
| `pnpm migrate:content:dry-run` / `migrate:content` / `migrate:validate` | Content import and URL validation |
| `pnpm seed:bootstrap` | Load the committed content into a fresh environment |
| `pnpm payload <command>` | Payload CLI (e.g. `pnpm payload run <script>`) |

## Project structure

```
src/app/(frontend)/           public site: [[...segments]] resolver, layout, sitemap.xml, robots.txt, llms.txt,
                              healthz, favicon, next/preview, next/exit-preview, next/revalidate, next/route-lookup
src/app/(payload)/            Payload admin + REST/GraphQL (framework-generated)
src/proxy.ts                  per-request CSP nonce; single-hop canonical case/trailing-slash redirects
src/payload.config.ts         Payload configuration (collections, globals, plugins, jobs, email, storage)
src/collections/ src/globals/ content model and settings
src/blocks/                   the 24 section types;  src/fields/ shared fields (links, SEO, rich text, settings)
src/access/                   role and access policies
src/hooks/                    publish guard, route registry and automatic redirects, cache revalidation
src/endpoints/                POST /api/enquiry
src/jobs/                     lead delivery job
src/components/               blocks/ (one renderer per section), templates/, layout/, forms/, ui/, analytics/, admin/, preview/
src/lib/                      cms/ (queries, cache tags), routing/, seo/ (metadata, JSON-LD, robots, llms), security/ (CSP),
                              leads/, forms/, clientIp, rateLimit, hash, url
src/migrations/               database migrations (12), applied in order
scripts/migrate/              crawl, extract, media download, video optimiser, import, validate
scripts/seed/ scripts/qa/     bootstrap seed; Lighthouse runner
tests/unit/ tests/int/ tests/e2e/   Vitest (real PostgreSQL) and Playwright suites
data/source/ data/reports/    extracted content and media manifest; generated reports
docs/                         handover, editor guide, runbook, release checklist, security, leads and analytics, tests
Dockerfile docker-compose.yml production image; local PostgreSQL (+ MinIO profile)
```

## Development workflow

- **Schema change:** edit `src/collections`, `src/globals` or `src/blocks` → `pnpm generate:types` → `pnpm migration:create <name>` → review the generated SQL (it should only add) → commit the migration with the change.
- **New section type:** add the block in `src/blocks`, register it in `src/blocks/index.ts`, add a renderer in `src/components/blocks`, then types + migration as above.
- **New third-party script:** add its host to `src/lib/security/csp.ts` and give inline snippets the request nonce (see `src/components/analytics/Analytics.tsx`).
- **Media URLs** always go through `mediaSrc()` (`src/lib/url.ts`); links rendered from CMS data go through `CMSLink` / `safeHref`.
- **Before committing:** `pnpm lint && pnpm typecheck && pnpm test:int`. CI also runs the browser tests against a production build.
- Commit messages describe the change and why; `main` is the release branch.

## Testing and quality

| Check | Result (18 December 2026, production build) |
| --- | --- |
| Integration and unit tests (Vitest, real PostgreSQL) | 57 passed — access rules, publishing workflow, leads, routing, redirects, security helpers, robots.txt, llms.txt |
| Browser tests (Playwright) | 36 passed, 2 skipped (other screen size) — pages, menus, carousels, enquiry flow, editor workflow, security headers |
| Accessibility (axe, WCAG 2.2 AA) | No serious or critical issues |
| Lighthouse | Mobile performance 97–100, desktop 100; accessibility 100; best practices 100 |
| URL coverage | All 89 legacy pages at their exact address; all 91 checked appendix URLs resolve |
| Database migrations | All 12 apply to an empty database |
| Dependencies | `pnpm audit`: no known vulnerabilities |

Evidence: [docs/TEST-EVIDENCE.md](docs/TEST-EVIDENCE.md), `data/reports/`.

## Configuration

All settings are environment variables; [.env.example](.env.example) lists each with placeholders. Use different secrets per environment and never commit real values.

| Variable | Production | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Required | Public origin, e.g. `https://advanintegrated.in` (canonical links, preview, allowed origins) |
| `PAYLOAD_SECRET` | Required | 32+ random characters; signs sessions (rotating signs everyone out) |
| `REVALIDATE_SECRET` | Required | Protects `POST /next/revalidate` |
| `DATABASE_URL`, `DATABASE_POOL_MAX` | Required | PostgreSQL connection (TLS in production); pool size (default 10) |
| `SITE_ALLOW_INDEXING` | `true` on production only | Allows search engine indexing (CMS switch must also be on) |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_FORCE_PATH_STYLE`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_URL` | Recommended | Media in an S3-compatible bucket; empty = local disk (`./media`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_FROM_NAME` | For email | Lead notifications, password-reset emails |
| `LEAD_EMAIL_ENABLED` | For email | `true` to email leads (recipients set on the form in the CMS) |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | Optional | Send leads to a CRM or n8n |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Recommended | Cloudflare Turnstile on enquiry forms |
| `TRUST_PROXY`, `TRUST_PROXY_HOPS` | Required behind a proxy | Read the visitor address from `X-Forwarded-For` for per-visitor limits |
| `ENQUIRY_RATE_LIMIT`, `ENQUIRY_GLOBAL_RATE_LIMIT`, `LOGIN_RATE_LIMIT` | Optional | Limits (defaults 5, 60, 20) |
| `JOBS_AUTORUN` | Optional | Built-in job runner for lead delivery (default on; one instance only) |
| `ENABLE_SCHEDULED_PUBLISH` | Optional | Scheduled publishing (needs a monitored job runner) |
| `INTERNAL_URL` | Optional | Address the app calls itself on (default `http://127.0.0.1:$PORT`) |
| `PAYLOAD_DB_PUSH`, `PAYLOAD_RUN_MIGRATIONS_ON_START` | Optional | Dev schema push (off in production); run migrations at start (prefer a separate step) |
| `TEST_DATABASE_URL`, `E2E_BASE_URL` | Tests only | Test database; site under test for Playwright |
| `SOURCE_RESOLVE_IP` | Tools only | Pin the source host IP for content capture |

## Deployment and operations

The live site runs on a single VPS with Docker: PostgreSQL 18, the site with uploads on a disk volume, and Caddy for HTTPS with automatic certificates (`deploy/`). Step-by-step: **[docs/DEPLOY-VPS.md](docs/DEPLOY-VPS.md)**, rehearsed end to end locally. The client-approval preview runs on AWS Amplify with Neon and S3. General procedures: [docs/RUNBOOK.md](docs/RUNBOOK.md) and [docs/RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md).

**Release**

1. Back up the database and the media bucket together.
2. Run migrations as a one-off step: `DATABASE_URL=… PAYLOAD_SECRET=… pnpm migration:run` (all 14 only add to the schema).
3. Build with secrets passed as BuildKit secrets:
   ```bash
   docker build --secret id=database_url,env=DATABASE_URL --secret id=payload_secret,env=PAYLOAD_SECRET \
     --build-arg NEXT_PUBLIC_SERVER_URL=https://advanintegrated.in -t advantage-web:<git-sha> .
   ```
4. Deploy; keep the previous tag for rollback.
5. Smoke-test `/healthz`, home, a service, an article, `/sitemap.xml` and one enquiry to a test recipient.

**Running it**

- One app instance (shared rate-limit store and a single job runner are needed before scaling out).
- CDN: cache `/_next/static/*` and media long-term; never cache `/admin`, `/api` or `/next/*`.
- `/healthz` checks the database (503 on failure); the container health check calls it every 15 s.
- Monitor 5xx rate, response time, restarts, database load, and failed or dead lead deliveries.
- Backups: daily database snapshots with point-in-time recovery (≥ 30 days), bucket versioning plus a second copy; rehearse a restore quarterly.
- Rollback: redeploy the previous image; migrations are forward-only, so restore the pre-release backup if needed; content mistakes are undone from Versions in the CMS.
- Logs contain no lead personal data; keep them ≤ 30 days.

## Before go-live

**Client decisions and content**

- [ ] Hosting: provider, managed PostgreSQL, media bucket, CDN, backup policy; DNS for advanintegrated.in.
- [ ] Business hours: Mon–Fri 9:00–18:00 or 10:00–18:00 (contact page shows 10:00–18:00).
- [ ] Registered legal company name.
- [ ] Enquiry and privacy email (nhrao@ or info@advanintegrated.in) and who receives lead emails.
- [ ] Approval from brands named in campaign stories (e.g. Hero MotoCorp, TVS, JioMart).
- [ ] Team section: confirm names and photos (Tarun Gandhi, Harish Kothari; currently hidden).
- [ ] 16 clients named only in articles: upload logos and approve if they should appear.
- [ ] Marketing claims (“best”, “top”, “leading”): approve or soften.
- [ ] Photo and video rights (all 309 media items marked “Rights not yet confirmed”).
- [ ] Search descriptions for Our Clients and Our Work (still “Advan Integrated official website.”).
- [ ] Two missing images (Apollo FOS blog photo, JBM logo) if originals exist.
- [ ] CMS users: administrator, editors, authors, sales.
- [ ] Integrations: SMTP, CRM/n8n webhook, GA4 or GTM, consent and data-retention policy.

**Launch configuration**

- [ ] Production variables set with new secrets.
- [ ] Proxy passes the visitor address; `TRUST_PROXY=true` and `TRUST_PROXY_HOPS` set.
- [ ] Turnstile keys set; a test enquiry reaches the right inbox or CRM.
- [ ] Migrations run, image deployed, smoke tests pass.
- [ ] Indexing on (`SITE_ALLOW_INDEXING=true` + SEO settings → Allow indexing); check `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
- [ ] Sitemap submitted to Google Search Console; watch 404s and Core Web Vitals for two weeks.
- [ ] No CSP errors in the browser console on home, a service, an article and contact.
- [ ] Uptime monitor on `/healthz`, alerts and daily backups on; one restore rehearsed.
- [ ] GitHub: clear the account billing lock so CI runs; consider making the repository private.

## Troubleshooting

- **`payload migrate` asks to continue after a dev-mode push** — the development database was synced by schema push. Do not answer yes (it can drop data); let `pnpm dev` or any `pnpm payload run` sync it, and test migrations on a fresh database instead.
- **Schema push asks “created or renamed?”** — answer in the prompt or reset the dev database. Production never pushes.
- **`Invalid src prop … hostname`** — media URLs must go through `mediaSrc()`; external media hosts need `S3_PUBLIC_URL`.
- **Script changes don’t appear on the site** — scripts run outside Next.js; call `POST /next/revalidate` with `x-revalidate-secret` (the importer does this automatically when it can).
- **Stale content after a local build** — `next build` reuses `.next/cache`; run `rm -rf .next` after bulk imports. CI and Docker build clean.
- **A third-party script is blocked** — add its host to `src/lib/security/csp.ts`.
- **Enquiries return 429 during testing** — the site-wide limit (60 per 10 minutes) was reached; restart the server or raise `ENQUIRY_GLOBAL_RATE_LIMIT` locally.
- **Login locked** — 5 failed attempts lock an account for 15 minutes; an administrator can unlock it under Users.
- **`robots.txt` blocks everything / `llms.txt` is 404** — expected outside production; see [Configuration](#configuration).

## Further documentation

| Document | For |
| --- | --- |
| [docs/DEPLOY-VPS.md](docs/DEPLOY-VPS.md) | Going live and updating on the VPS: setup, content, DNS, backups, rollback |
| [docs/HANDOVER.md](docs/HANDOVER.md) | Client handover summary |
| [docs/EDITOR-GUIDE.md](docs/EDITOR-GUIDE.md) | Editors: sections, media, publishing, SEO settings |
| [docs/RUNBOOK.md](docs/RUNBOOK.md) | Operations: architecture, environment, release, caching, monitoring, backups, security controls |
| [docs/RELEASE-CHECKLIST.md](docs/RELEASE-CHECKLIST.md) | Step-by-step launch checklist |
| [docs/SECURITY.md](docs/SECURITY.md) | Security model and practices |
| [docs/LEADS-AND-ANALYTICS.md](docs/LEADS-AND-ANALYTICS.md) | Enquiry flow, webhook payload, analytics events |
| [docs/TEST-EVIDENCE.md](docs/TEST-EVIDENCE.md) | Test coverage and results |
| [docs/01-discovery-and-architecture.md](docs/01-discovery-and-architecture.md) | Architecture decisions |
| [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) | Open questions and approvals |
| [data/reports/](data/reports/) | URL validation and Lighthouse reports |

## Licence and assets

Source code: proprietary to AD Vantage Integrated Marketing (`UNLICENSED`). Text, photographs, logos and video are the client’s content, used on their instruction; media rights are marked “Rights not yet confirmed” until the client confirms them. Typeface: Roboto (Apache License 2.0) via `next/font`.
