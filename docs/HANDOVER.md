# AD Vantage website — handover documentation

As of 18 December 2026. The shared, editable version of this document (with an architecture diagram and Word/PDF export) is maintained alongside this file; this copy travels with the code.

## Summary

The new advanintegrated.in is built, tested and ready to deploy; it is not live yet. Hosting, domain and a few content approvals are the remaining steps (see [Before go-live](#before-go-live)).

It is a fast, search-friendly company website where every page, section, menu, contact detail, form and article is edited in a content management system (CMS). No developer is needed for day-to-day changes.

| Item | Detail |
| --- | --- |
| Website address (planned) | https://advanintegrated.in |
| CMS sign-in | https://advanintegrated.in/admin (first account created becomes the administrator) |
| Source code | https://github.com/Abhisharma08/Advantage-website (branch `main`) |
| Content at handover | 9 pages, 40 service pages in 3 groups, 40 blog articles and campaign stories, 25 client logos, 3 testimonials, 309 images and videos |
| Old URLs | All 89 existing page addresses keep working at the same path; case and trailing-slash variants redirect once |
| Editor documentation | [`docs/EDITOR-GUIDE.md`](EDITOR-GUIDE.md) |
| Operations documentation | [`docs/RUNBOOK.md`](RUNBOOK.md), [`docs/RELEASE-CHECKLIST.md`](RELEASE-CHECKLIST.md), [`docs/SECURITY.md`](SECURITY.md) |

## Tech stack

The site is one Node.js application: Next.js renders the public pages and Payload CMS provides the admin and content API, both on one PostgreSQL database. All versions are pinned in `package.json` and `pnpm-lock.yaml`.

| Layer | Technology | Version | Role |
| --- | --- | --- | --- |
| Runtime | Node.js | 24 (22 also supported) | Runs the application |
| Web framework | Next.js (App Router) | 16.4.6 | Page rendering, routing, image optimisation, caching |
| UI library | React | 19.2.9 | Components |
| CMS | Payload CMS | 3.96.0 | Admin panel, content model, access control, REST and GraphQL API, jobs |
| Rich text | Payload Lexical editor | 3.96.0 | Article and section text |
| Database | PostgreSQL | 17 | All content, users and leads |
| Media storage | Local disk, or any S3-compatible bucket | Payload storage-s3 3.96.0 | Images, video, PDFs |
| Styling | Tailwind CSS | 4.3 | Design tokens and layout |
| Typeface | Roboto (self-hosted via next/font) | — | Brand type |
| Image processing | sharp | 0.35.6 | Resizing to WebP/AVIF |
| Validation | zod | 4.6 | Form and input validation |
| Email | Nodemailer (SMTP) | Payload email adapter 3.96.0 | Lead notifications |
| Language | TypeScript | 5.7 | Whole codebase |
| Package manager | pnpm | 10.34 | Dependencies |
| Tests | Vitest 4.1, Playwright 1.63, axe-core, Lighthouse 13.9 | — | Integration, browser, accessibility, performance |
| Container | Docker (Node Alpine, non-root user) | — | Production image with health check |
| CI | GitHub Actions | — | Lint, type check, tests on every push |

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

Visitors and editors reach the same app through a reverse proxy; the app keeps content, users and leads in PostgreSQL and files in a media bucket, and hands leads to email or a CRM. Cloudflare Turnstile and Google Analytics run in the visitor’s browser when configured.

## Website structure

Every public address is resolved by one route registry, so each document owns exactly one URL and renaming a page creates a redirect automatically.

| Area | Address | Built from |
| --- | --- | --- |
| Home | `/` | Video hero slider, What we do, About, Our Work, testimonials carousel, client logos, enquiry form |
| Services overview | `/services` | Group cards that jump to three chapters with photo tiles of every service |
| Service pages (40) | e.g. `/metro-advertising` | Photo hero, overview, sections, related work, “More in” tiles, quote form pre-set to the service |
| Service groups | Retail Branding (1), Brand Activation (14), Outdoor Ads (25) | Used for menus, tiles and breadcrumbs |
| Blog and campaign stories (40) | `/blog`, `/blog/<slug>`, `/blog/page/2` | Listing with search; articles with sidebar and related services |
| About, Our Work, Clients, Contact | `/about`, `/our-work`, `/client`, `/contact` | CMS pages built from sections |
| Legal | `/privacy-policy`, `/terms-conditions` | Document layout with an “On this page” contents list |
| Machine-readable | `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Generated from published content |
| Internal | `/admin`, `/api/*`, `/next/*`, `/healthz` | CMS, API, preview and cache endpoints, health check |

The header carries a services mega menu, a phone link and a “Request a quote” button that opens the enquiry form in a side panel. Unknown addresses return a real 404 page.

## Content management (Payload CMS)

Editors sign in at `/admin`. Pages, services, articles and case studies are assembled from 24 reusable section types that can be added, reordered, duplicated and removed; nothing on the public site is hard-coded.

### What can be edited

| CMS area | Contains |
| --- | --- |
| Pages | Home, About, Our Work, Clients, Contact, Services, Blog, legal pages |
| Services and Service groups | 40 services in 3 groups: summary, cover and banner images, sections, related services and work |
| Posts | Blog articles and campaign stories, categories, author, related services |
| Case studies | Structured project write-ups (none published yet) |
| Clients, Testimonials, Team | Logos, quotes and people; shown only when Approval status is *Approved* |
| Media | Images (resized automatically), videos, PDFs; alt text required for meaningful images |
| Forms and Form submissions | The enquiry form definition and the leads it collects |
| Redirects | Old-to-new address rules (internal targets only) |
| Header, Footer | Menus, mega menu, footer columns, legal links, quote button |
| Site settings | Name, logos, favicon, contact details, address, hours, map embed link, social links, default banner |
| SEO settings | Default title and description, share image, indexing switch, AI crawler policy, analytics (GTM or GA4) and consent |

### Section types

Hero (banner, slider with video, full-bleed), Banner / call to action, Rich text (readable, wide or long document), Text and image, Feature list (grid, list, green panel, tinted cards, bordered cards), Process, FAQ, Statistics, Comparison table, Image with quote, Campaign details, Divider, Enquiry form, Contact details with map, Service cards (photo tiles, group index, rows, list, route map), Portfolio grid, Article feed, Testimonials (carousel, grid, list), Team grid, Related content, Gallery, Logo cloud, Video embed, Download card.

### Roles

| Role | Can do |
| --- | --- |
| Admin | Everything, including users, roles, settings, redirects and leads |
| Editor | Create, edit and publish all content; approve clients and testimonials |
| Author | Write drafts and edit their own documents and uploads; cannot publish, change live content directly or approve records |
| Sales | Read and update leads (status and notes) only |

### Publishing workflow

1. Authors and editors write; changes autosave as drafts every 1.5 s.
2. **Preview** shows the draft on the real site layout (editors only, never indexed).
3. An editor publishes; the page is updated on the very next visit (the cache is cleared on publish).
4. Every save keeps a version (up to 50 per document) that can be compared and restored.
5. Renaming or moving a page creates a redirect from its old address automatically.

## Features

### Search engines and AI assistants

- Per-page SEO title, description, share image and noindex switch, with sensible defaults from SEO settings.
- Canonical URLs, Open Graph tags and structured data (LocalBusiness or Organization, Service, BlogPosting, BreadcrumbList).
- `/sitemap.xml` lists every published page; `/robots.txt` hides admin, API and search-result URLs.
- `/llms.txt` gives AI assistants a summary, contact facts, every service, the main pages and the latest 15 articles.
- SEO settings → AI crawlers: allow all (default), block model training only, or block all.
- Indexing is off everywhere except production: both the *Allow indexing* switch and the `SITE_ALLOW_INDEXING` setting must be on.

### Addresses and redirects

- The 89 existing page addresses are preserved exactly, including legacy capitals such as `/blog/best-fos-agency-in-India`.
- Case and trailing-slash variants redirect to the canonical address in a single 308 hop; there are no chains or loops.
- Redirects managed in the CMS only point inside the site.

### Enquiries and leads

- One enquiry form, used on the contact page, every service page, the home page and the header “Request a quote” panel; on service pages the service is pre-selected.
- Each submission is stored first (with a lead ID such as `ADV-20261218-1A2B3C4D`), then delivered by email and/or webhook to a CRM such as n8n, with automatic retries for up to 6 attempts.
- Duplicate submissions from double clicks are merged; delivery problems are visible in the admin.
- Spam protection: hidden honeypot field, minimum fill time, rate limits and optional Cloudflare Turnstile.
- Email and webhook delivery are off until configured (see [Configuration](#configuration)). Details: [`docs/LEADS-AND-ANALYTICS.md`](LEADS-AND-ANALYTICS.md).

### Analytics

- Google Tag Manager or GA4 (one, not both), set in SEO settings; nothing loads until the visitor accepts the cookie banner when consent is required.
- Events: `generate_lead`, `form_error`, `click_to_call`, `click_whatsapp`, `download_profile`, `view_case_study`. No names, emails, phone numbers or messages are ever sent to analytics.

### Media and video

- Uploaded images are converted to WebP/AVIF in four sizes and served at the size each screen needs.
- Home showreel: the 242.5 MB original was compressed to 9.1 MB (1280×720) for tablets and desktops and 4.3 MB (412×640 upright) for phones. The photo shows first; the video fades in once playing, and visitors who prefer reduced motion or save data keep the photo.
- `pnpm migrate:media:video` reproduces both video files from an original.

### Performance and accessibility

- Lighthouse on the production build: performance 97–100 on mobile and 100 on desktop, accessibility 100, best practices 100, layout shift at or below 0.001.
- Designed to WCAG 2.2 AA: keyboard-operable menus and carousels, visible focus, colour contrast checked, reduced-motion respected; automated axe scans report no serious or critical issues.
- The first visit after publishing always shows the new content.

## Security

A penetration test on 18 December 2026 found no critical issues; every finding was fixed and covered by automated tests the same day. `pnpm audit` reports no known vulnerabilities in any dependency.

| Area | Control |
| --- | --- |
| Access control | Enforced on the server for the website, REST, GraphQL and internal calls; visitors can read only published, approved content |
| Sign-in | 5 wrong passwords lock an account for 15 minutes; messages never reveal whether an account exists; deactivated users cannot sign in; sessions last 8 hours |
| Throttling | Sign-in: 20 attempts per address per 15 minutes. Password reset: 5 per address per 15 minutes and 3 emails per account per hour. Enquiries: 5 per address and 60 site-wide per 10 minutes |
| Authors | May change live content only as a draft for review; may edit only their own documents and uploads; any edit to a client, testimonial or team record returns it to pending |
| Browser protection | Enforced Content-Security-Policy with a fresh nonce on every page, HSTS, frame and MIME-sniffing protection, strict referrer policy |
| Links and input | Unsafe link schemes (`javascript:`, `data:`) are never rendered; all form input is validated; SVG and HTML uploads are blocked; uploads are capped at 50 MB |
| Cookies | Sign-in cookie is HttpOnly, Secure and SameSite=Lax |
| Secrets | None in the repository; production secrets are passed to Docker builds as BuildKit secrets |
| Infrastructure | Docker image runs as a non-root user; the database is reachable only on a private network |

Per-address limits work only behind a reverse proxy that passes the visitor’s address (`TRUST_PROXY=true`); without it only the site-wide enquiry limit applies. Limits are held in memory, so run one app instance unless a shared store such as Redis is added. Details are in [`docs/SECURITY.md`](SECURITY.md) and [`docs/RUNBOOK.md`](RUNBOOK.md).

## Configuration

All settings are environment variables; [`.env.example`](../.env.example) lists every one with placeholders. Use different secrets for each environment and never commit real values.

| Variable | Required in production | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SERVER_URL` | Yes | Public address, e.g. `https://advanintegrated.in` (canonical links, preview, allowed origins) |
| `PAYLOAD_SECRET` | Yes | 32+ random characters; signs sessions (rotating it signs everyone out) |
| `REVALIDATE_SECRET` | Yes | Protects the cache-purge endpoint `POST /next/revalidate` |
| `DATABASE_URL` | Yes | PostgreSQL connection (with TLS in production); `DATABASE_POOL_MAX` sets the pool size (10) |
| `SITE_ALLOW_INDEXING` | Yes, `true` on production only | Lets search engines index the site (the CMS switch must also be on) |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_FORCE_PATH_STYLE`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_PUBLIC_URL` | Recommended | Media in an S3-compatible bucket; empty = local disk |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_FROM_NAME` | For email | Lead notifications and password-reset emails |
| `LEAD_EMAIL_ENABLED` | For email | `true` to email leads (recipients are set on the form in the CMS) |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | Optional | Send each lead to a CRM or n8n |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Recommended | Cloudflare Turnstile bot check on enquiry forms |
| `TRUST_PROXY`, `TRUST_PROXY_HOPS` | Yes, behind a proxy | Read the visitor’s address from the proxy for per-visitor limits |
| `ENQUIRY_RATE_LIMIT`, `ENQUIRY_GLOBAL_RATE_LIMIT`, `LOGIN_RATE_LIMIT` | Optional | Limits (defaults 5, 60 and 20) |
| `JOBS_AUTORUN` | Optional | Built-in runner for lead delivery retries (default on) |
| `ENABLE_SCHEDULED_PUBLISH` | Optional | Scheduled publishing; needs a monitored job runner |
| `INTERNAL_URL` | Optional | Address the app uses to call itself (default `http://127.0.0.1:$PORT`) |
| `PAYLOAD_RUN_MIGRATIONS_ON_START` | Optional | Run migrations when the server starts (a separate migration step is preferred) |

## Deployment and operations

The site ships as one Docker image that runs anywhere containers run, with a managed PostgreSQL database and an S3-compatible bucket behind a CDN or reverse proxy with TLS. These steps have been verified locally but not yet against production infrastructure, which is still to be chosen.

### Release steps

1. Back up the database and the media bucket at the same time.
2. Apply database migrations as a one-off step: `pnpm migration:run` with the production `DATABASE_URL` and `PAYLOAD_SECRET`. All 12 migrations only add to the schema and apply cleanly to an empty database.
3. Build the image, passing secrets as BuildKit secrets:
   `docker build --secret id=database_url,env=DATABASE_URL --secret id=payload_secret,env=PAYLOAD_SECRET --build-arg NEXT_PUBLIC_SERVER_URL=https://advanintegrated.in -t advantage-web:<git-sha> .`
4. Deploy the new image and keep the previous tag for rollback.
5. Smoke-test `/healthz`, the home page, a service, an article, `/sitemap.xml` and one enquiry to a test recipient.

### Running it

- **Instances:** run one app instance. More need a shared rate-limit store such as Redis, and the job runner on exactly one instance.
- **Caching:** pages render on each visit from a tagged data cache that publishing clears. Cache `/_next/static/*` and media at the CDN for a long time; never cache `/admin`, `/api` or `/next/*`.
- **Health:** `/healthz` checks the database and returns 503 on failure; the container health check calls it every 15 s.
- **Monitoring:** alert on 5xx errors, response time, restarts and database load, and on failed or dead lead deliveries (shown in the admin).
- **Backups:** daily database snapshots with point-in-time recovery kept for 30 days or more; bucket versioning with a second copy. Rehearse a restore every quarter.
- **Rollback:** redeploy the previous image tag. Migrations are forward-only, so restore the pre-release backup if a release must be undone. Content mistakes are undone from a document’s Versions.
- **Logs:** contain no lead personal data; keep them for 30 days at most.

Full procedures are in [`docs/RUNBOOK.md`](RUNBOOK.md) and [`docs/RELEASE-CHECKLIST.md`](RELEASE-CHECKLIST.md).

## Code repository

The code lives at https://github.com/Abhisharma08/Advantage-website on branch `main`; every change is a commit with a description.

### Layout

| Path | Contents |
| --- | --- |
| `src/app` | Next.js routes: the public site (`(frontend)`), the Payload admin and API (`(payload)`), sitemap, robots, llms.txt, health check |
| `src/collections`, `src/globals` | Content model: collections (pages, services, posts, media, leads…) and settings |
| `src/blocks` | The 24 section types editors build pages from |
| `src/components` | Page templates, section renderers, header, footer, forms, analytics |
| `src/access`, `src/hooks` | Permission rules and the publishing, routing and cache hooks |
| `src/lib` | Data queries and caching, routing, SEO, security policy, lead handling, rate limits |
| `src/proxy.ts` | Runs before each page: security policy nonce and canonical-address redirects |
| `src/migrations` | Database migrations (12), applied in order |
| `scripts` | Content import and media tools (`migrate/`), seed data (`seed/`), QA tools (`qa/`) |
| `tests` | Integration and unit tests (`int/`, `unit/`) and browser tests (`e2e/`) |
| `docs` | Editor guide, runbook, release checklist, security, leads and analytics, test evidence |
| `Dockerfile`, `docker-compose.yml` | Production image; local PostgreSQL (and optional MinIO) |

### Everyday commands

| Command | Does |
| --- | --- |
| `pnpm install` | Install dependencies (Node 24, pnpm 10) |
| `docker compose up -d postgres` | Start the local database |
| `pnpm dev` | Local development at http://localhost:3000 (admin at `/admin`) |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` / `pnpm typecheck` / `pnpm format` | Code quality |
| `pnpm migration:create <name>` / `pnpm migration:run` / `pnpm migration:status` | Database schema changes |
| `pnpm generate:types` | Refresh TypeScript types after a schema change |
| `pnpm test:int` / `pnpm test:e2e` / `pnpm test:lighthouse` | Integration, browser and performance tests |
| `pnpm migrate:content` / `pnpm migrate:validate` | Re-run the content import (never overwrites CMS edits) and check every URL |
| `pnpm migrate:media:video` | Make web versions of a large video (needs ffmpeg) |
| `pnpm seed:bootstrap` | Minimal demo content for CI or a fresh environment |

## Quality evidence

All checks pass on the final production build of 18 December 2026; GitHub Actions runs lint, type checks, integration tests and a production build on every push once account billing allows it.

| Check | Result |
| --- | --- |
| Integration and unit tests (Vitest, real PostgreSQL) | 57 passed: access rules, publishing workflow, leads, routing, redirects, security helpers, robots.txt, llms.txt |
| Browser tests (Playwright) | 36 passed, 2 skipped (they apply only to the other screen size): pages, menus, carousels, enquiry flow, editor workflow, security headers |
| Accessibility (axe, WCAG 2.2 AA rules) | No serious or critical issues on the tested pages |
| Lighthouse, mobile | Performance 97–100, accessibility 100, best practices 100 |
| Lighthouse, desktop | Performance 100, accessibility 100, best practices 100 |
| URL coverage | All 89 legacy pages resolve at their exact address; all 91 checked appendix URLs resolve |
| Database migrations | All 12 apply to an empty database |
| Dependencies (`pnpm audit`) | No known vulnerabilities |
| Penetration test | No critical issues; all findings fixed and covered by tests |

Reports are kept in `data/reports/` (Lighthouse, migration validation) and [`docs/TEST-EVIDENCE.md`](TEST-EVIDENCE.md).

## Before go-live

The website is complete; launch now depends on hosting and the client decisions below. Client logos, testimonials and the home video are already approved and live in the build.

### Client decisions and content

- [ ] Hosting: choose the provider, managed PostgreSQL, media bucket, CDN and backup policy; point DNS for advanintegrated.in.
- [ ] Business hours: confirm which is correct, Mon–Fri 9:00–18:00 or Mon–Fri 10:00–18:00 (the contact page currently shows 10:00–18:00).
- [ ] Registered legal company name, for legal pages and search-engine business details.
- [ ] Enquiry and privacy email: nhrao@advanintegrated.in or info@advanintegrated.in, and who receives lead emails.
- [ ] Campaign stories: confirm each named brand (for example Hero MotoCorp, TVS, JioMart) approves public use.
- [ ] Team section: confirm names and photos before showing Tarun Gandhi and Harish Kothari (currently hidden).
- [ ] 16 clients named only in articles: upload logos and approve if they should appear in logo strips.
- [ ] Marketing claims (“best”, “top”, “leading”): approve or soften the copy carried over as written.
- [ ] Photo and video rights: confirm; all 309 media items are marked “Rights not yet confirmed”.
- [ ] Search descriptions for Our Clients and Our Work, which still read “Advan Integrated official website.”
- [ ] Two missing images (an Apollo FOS blog photo and the JBM logo) if originals exist.
- [ ] CMS users: name the administrator, editors, authors and sales users; the first account created becomes administrator.
- [ ] Integrations: SMTP account, CRM or n8n webhook, GA4 or GTM container, consent and data-retention policy.

### Launch configuration

- [ ] Set all production variables ([Configuration](#configuration)), with new secrets.
- [ ] Reverse proxy passes the visitor’s address; `TRUST_PROXY=true` and `TRUST_PROXY_HOPS` set.
- [ ] Cloudflare Turnstile keys set; a test enquiry succeeds and reaches the right inbox or CRM.
- [ ] Run migrations, deploy, and smoke-test ([Deployment and operations](#deployment-and-operations)).
- [ ] Turn on indexing: `SITE_ALLOW_INDEXING=true` and SEO settings → Allow indexing; check `/robots.txt`, `/sitemap.xml` and `/llms.txt`.
- [ ] Submit the sitemap in Google Search Console; watch 404s and Core Web Vitals for the first two weeks.
- [ ] Browser console on the home, a service, an article and the contact page shows no security-policy errors.
- [ ] Uptime monitor on `/healthz`, alerts and daily backups switched on; one restore rehearsed.
- [ ] GitHub: resolve the account billing lock so automated checks run; consider making the repository private.

The complete technical checklist is [`docs/RELEASE-CHECKLIST.md`](RELEASE-CHECKLIST.md).
