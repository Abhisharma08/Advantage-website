# Test evidence

Environment: macOS (Darwin 27.2), Node 24.24.0, pnpm 10.34.10, PostgreSQL 17 (Docker), Chromium (Playwright 1.63). Date: 2026-12-17 (UTC). Logs: `data/reports/evidence/*.log`.

| Check | Command | Started (UTC) | Exit | Result |
|---|---|---|---|---|
| Lint | `pnpm lint` | 06:29:54 | 0 | no errors, no warnings |
| Types | `pnpm typecheck` | 06:29:58 | 0 | strict TS, no errors |
| Unit + integration (real PostgreSQL test DB) | `pnpm test:int` | 06:30:01 | 0 | 6 files, **39/39 passed** |
| Production build (clean `.next`) | `pnpm build` | 06:30:40 | 0 | 89 legacy routes pre-rendered |
| E2E vs production server (desktop + mobile, axe WCAG 2.2 AA) | `E2E_BASE_URL=http://localhost:3000 pnpm test:e2e` | 06:31:12 | 0 | **30 passed**, 1 skipped (mobile-only test on desktop project) |
| Migration validation (DB + live HTTP) | `pnpm migrate:validate -- --base-url=…` | 06:31:51 | 0 | **PASS** — see `data/reports/migration-report.md` |
| Lighthouse lab (mobile + desktop × 7 templates) | `pnpm test:lighthouse` | 06:32:06 | 0 | see `data/reports/lighthouse.md` |

Additional verification performed during development:

- Initial + follow-up migrations applied to an empty database with push disabled (`migration:run`, `migration:status` → both ran).
- CI path simulated: migrations-only database + `seed:bootstrap` without media binaries → all content imported, 0 errors.
- Importer idempotency: repeated runs report all services, articles and pages **unchanged**; media deduplicated by SHA-256.
- Docker image (`linux`, Node 24 alpine): built with DB build-secrets, container `healthy`, runs as `nextjs`; routes, case/slash redirects, 404, `/_next/image` verified.
- Admin live preview verified in the browser (iframe through `/next/preview`, draft banner shown).

## What the suites cover (master prompt §16)

| Area | Evidence |
|---|---|
| Client editing | e2e: create page with 3 sections, reorder, duplicate, remove, SEO, publish, draft edit (public unchanged), publish, restore version (as draft, not public until published), rename → redirect |
| Auth / access | int: anonymous draft reads fail; author cannot publish/unpublish/edit others/change roles; editor publishes; leads private; sales status-only; approval-gated records; registry/migration records private. e2e: preview 401 anonymously |
| Migration | validate: 89/89 legacy pages at exact paths, 41/41 appendix article URLs + 50 navigation URLs resolve, all article dates preserved, old sitemap fully covered |
| SEO | e2e/validate: one H1, title, description, self-canonical on all 89 pages; variants single-hop 308; unknown → 404; sitemap matches registry; JSON-LD parses, no ratings/reviews |
| Forms | int: valid lead persisted once, idempotent retries, field errors, honeypot/timing, outbox retry/backoff/dead-letter, no PII in errors. e2e: real UI submission, attribution stored, editor/public forbidden |
| Accessibility | axe on 8 templates × 2 viewports: 0 serious/critical; keyboard-operable mobile menu; Lighthouse a11y 100 |
| Performance | Lighthouse perf 99–100 mobile, 100 desktop; CLS 0.000 everywhere; mobile LCP ≤ 2.26 s (lab) |

## Not measured / limitations

- **Field data** (CrUX/RUM) — requires production traffic.
- Lighthouse **SEO = 69** is caused only by the intentional `noindex` in non-production.
- E2E runs against the local dev database with migrated content; editor workflow uses the authenticated REST API for content changes plus an admin-UI login/navigation check (Payload's own block editor UI is not scripted click-by-click).
- Email/CRM delivery tested with injected adapters; no live sends (by design).

## Visual design pass (2026-12-17)

Audited every template at 1440 px and 390 px (`scripts/qa/visual-audit.ts`) and fixed: display/prose type hierarchy, route-map balance (line rows + multi-column stations), invisible white feature icons (dark tiles), orphan and ALL-CAPS source headings, 16:9 cards, footer grid, active navigation state, stacked mobile hero, and one AA contrast failure found by axe (hero intro on brand green, 4.35:1 → white). Re-verified on a clean production build: lint/types clean, 39/39 integration, 30/30 e2e (axe 0 serious/critical), migration validation PASS, Lighthouse perf 98–100 / a11y 100 / best practices 100 / CLS 0.

## Live-site design alignment (2026-12-17)

Captured all 89 live pages (desktop) + 10 key pages (mobile) with `pnpm qa:source-screenshots` and aligned the design system and templates to them. During production QA a real caching defect was found and fixed: after publishing, the first request was served the previous page (pre-rendered cache, stale-while-revalidate). Public pages now render per request on top of the tagged data cache; verified by replaying the publish sequence (first request fresh for new and edited pages) and by the e2e editor workflow. Results on a clean production build: lint/types clean; 39/39 integration; 33/33 e2e (axe 0 serious/critical); all 4 migrations apply to an empty DB; migration validation PASS; Lighthouse performance 98–100 (mobile) / 100 (desktop), accessibility 100, best practices 100, CLS ≤ 0.001.

### Live-site section styles (2026-12-17)

About (Mission/Vision tinted cards, Our Story green-edge cards), contact page (form left + info cards, click-to-load map, directions buttons), green CTA band, green “strategies” panel, icon lists, green-tick checklists, header quote drawer (native modal dialog), blog search. Clean production build: lint/types clean; 39/39 integration; 33/33 e2e; migration validation PASS; all 5 migrations apply to an empty database; Lighthouse performance 98–100 mobile / 100 desktop, accessibility 100, best practices 100.
