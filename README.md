# AD Vantage Integrated Marketing — website & CMS

A CMS-driven rebuild of https://advanintegrated.in/ on **Next.js 16 (App Router) + Payload CMS 3 + PostgreSQL**, with the existing content, URLs, services and articles migrated.

**Handover:** a complete overview — tech stack, architecture, CMS, features, security, configuration, deployment and the go-live checklist — is in [docs/HANDOVER.md](docs/HANDOVER.md).

Every page, section, navigation item, contact detail, form and article is editable in the CMS at `/admin`. Pages are built from 24 reusable sections that editors can add, reorder, duplicate and remove.

| | |
|---|---|
| Stack | Next.js 16.4.6, React 19.2.9, Payload 3.96.0 (all `@payloadcms/*` pinned to the same version), PostgreSQL 17, Tailwind CSS 4, TypeScript strict |
| Runtime | Node.js 24.24.0 (`.nvmrc`), pnpm 10 |
| Docs | [Architecture](docs/01-discovery-and-architecture.md) · [Editor guide](docs/EDITOR-GUIDE.md) · [Runbook](docs/RUNBOOK.md) · [Release checklist](docs/RELEASE-CHECKLIST.md) · [Leads & analytics](docs/LEADS-AND-ANALYTICS.md) · [Security](docs/SECURITY.md) · [Test evidence](docs/TEST-EVIDENCE.md) · [Open questions](docs/OPEN-QUESTIONS.md) |
| Reports | [Migration report](data/reports/migration-report.md) · [Lighthouse](data/reports/lighthouse.md) |

## Local setup (macOS / Linux)

Prerequisites: Node 24.24.0 (`nvm install`), pnpm 10 (`corepack enable`), Docker.

```bash
nvm use
pnpm install
cp .env.example .env            # then set POSTGRES_PASSWORD, DATABASE_URL, PAYLOAD_SECRET, REVALIDATE_SECRET
docker compose up -d postgres   # PostgreSQL on 127.0.0.1:5442 (+ advantage_test database for tests)
pnpm dev                        # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

In development Payload pushes the schema automatically. To mirror production, set `PAYLOAD_DB_PUSH=false` and run `pnpm migration:run`.

### First administrator

Open `/admin` on an empty database and create the first user — it automatically becomes an **administrator**. After that, only administrators can create users or change roles (Users → create, choose role: admin / editor / author / sales).

### Load the migrated content

```bash
pnpm migrate:crawl                 # 1. re-crawl the live site (robots-aware, conservative)
pnpm migrate:extract               # 2. raw HTML → data/source/extracted.json (structured, no raw HTML in the CMS)
pnpm migrate:media:download        # 3. download authorised media (validated, hashed)
FFMPEG=/path/to/ffmpeg pnpm migrate:media:video https://advanintegrated.in/images/ad-vantage-promo-vdo.mp4 <original.mp4>
                                  #    web version of the home showreel (oversized originals are not downloaded)
FFMPEG=/path/to/ffmpeg pnpm migrate:media:video --phone https://advanintegrated.in/images/ad-vantage-promo-vdo.mp4 <original.mp4>
                                  #    upright phone version (412×640, ~4 MB)
pnpm migrate:content:dry-run       # 4. plan only — writes data/reports/import-dry-run.json
pnpm migrate:content               # 5. idempotent import (upsert by source key; editor-modified records are skipped)
pnpm migrate:validate -- --base-url=http://localhost:3000   # 6. reconciliation + live HTTP checks → data/reports/migration-report.md
```

Steps 1–3 are only needed to refresh the source capture; the committed `data/source/extracted.json` is enough for `pnpm seed:bootstrap` (content without media binaries). If your network cannot resolve `advanintegrated.in`, set `SOURCE_RESOLVE_IP` for the download step.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | Next.js dev server, production build (needs DB access for the shared layout / 404 page), production server |
| `pnpm lint` / `typecheck` / `format` | ESLint (next core-web-vitals + TS), `tsc --noEmit`, Prettier |
| `pnpm test:int` | Unit + integration tests against the real PostgreSQL **test** database (`TEST_DATABASE_URL`) |
| `pnpm test:e2e` | Playwright (desktop + mobile) incl. axe accessibility scans; set `E2E_BASE_URL` to test a running build |
| `pnpm test` | Both of the above |
| `pnpm test:lighthouse [url]` | Lighthouse lab runs (mobile + desktop) per template → `data/reports/lighthouse.md` |
| `pnpm generate:types` / `generate:importmap` | Regenerate `src/payload-types.ts` / admin import map after schema changes |
| `pnpm migration:create <name>` / `migration:run` / `migration:status` | Payload database migrations (`src/migrations`, committed) |
| `pnpm migrate:*` | Content migration pipeline (see above) |
| `pnpm seed:bootstrap` | Import the committed migrated content into a fresh environment |

## Project structure

```
src/app/(frontend)/        public site: [[...segments]] resolver, preview, sitemap.xml, robots.txt, healthz, favicon
src/app/(payload)/         Payload admin + REST/GraphQL (framework-generated)
src/proxy.ts               single-hop canonical case/trailing-slash redirects
src/collections/ globals/  CMS schema;  src/blocks/ block schemas;  src/fields/ shared field groups
src/access/ hooks/         access policies, publish guard, route registry & redirects, revalidation
src/components/            blocks/ (one renderer per block), templates/, layout/, forms/, ui/, analytics/
src/lib/                   cms queries & cache tags, routing normalisation, SEO metadata/JSON-LD, leads
src/migrations/            reviewed database migrations
scripts/migrate/           crawl, extract, media download, import, validate (+ mapping.ts for reviewed classification)
tests/unit|int|e2e/        Vitest (PostgreSQL) and Playwright suites
data/source/ data/reports/ crawl manifest, extracted content, media manifest; generated reports
docs/                      architecture, editor guide, runbook, release checklist, security, open questions
```

## Troubleshooting

- **Schema push asks "created or renamed?"** — development push detected a rename. Answer in the prompt, or reset the dev database. Production never pushes; it uses migrations.
- **`Invalid src prop … hostname "localhost"`** — media URLs must go through `mediaSrc()`; external media hosts need `S3_PUBLIC_URL`.
- **Changes from scripts don't appear** — scripts run outside Next.js. The importer calls `POST /next/revalidate` when `REVALIDATE_SECRET` is set and the site is reachable; otherwise call it yourself.
- **Builds show stale content** — `next build` reuses `.next/cache`; CI/Docker builds start clean. Locally `rm -rf .next` before building after bulk imports.
- **Login locked** — 5 failed attempts lock an account for 15 minutes; an administrator can unlock it under Users.

## Licence & assets

Source code: proprietary to the client (UNLICENSED). Migrated text, photographs and logos come from advanintegrated.in and are used on the client's instruction; every migrated media item is marked *rights: unverified* until confirmed (see `docs/OPEN-QUESTIONS.md`). Typeface: Archivo (SIL Open Font License) via `next/font`.
