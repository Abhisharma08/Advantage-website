# Production runbook

Status: **not deployed.** Hosting, DNS and credentials are open client decisions (see `OPEN-QUESTIONS.md` #14–15). Steps marked *(untested)* have not been exercised against real infrastructure.

## 1. Target architecture

```
Visitors ─▶ CDN / reverse proxy (TLS, HTTP→HTTPS, caching of /_next/static and media)
            └─▶ App container(s): advantage-web (Node 24, Next.js standalone, non-root, /healthz)
                  ├─▶ Managed PostgreSQL 17 (private network, TLS, automated backups + PITR)
                  └─▶ S3-compatible bucket for media (least-privilege key, public-read via CDN)
```

- Run **one** app instance unless you replace the in-memory enquiry rate limiter with a shared store (Redis) and run the job runner (`JOBS_AUTORUN=true`) on exactly one instance (or a separate worker).
- Never expose PostgreSQL publicly. Restrict `/admin` by IP allowlist or SSO at the proxy if possible.

## 2. Environment

Copy `.env.example`; set per environment (never reuse staging secrets in production):
`NEXT_PUBLIC_SERVER_URL=https://advanintegrated.in`, `PAYLOAD_SECRET` (32+ random), `REVALIDATE_SECRET`, `DATABASE_URL` (TLS), `S3_*` + `S3_PUBLIC_URL`, `SMTP_*`, `LEAD_EMAIL_ENABLED`, `LEAD_WEBHOOK_URL/SECRET`, `TRUST_PROXY=true` + `TRUST_PROXY_HOPS` (behind your proxy — required for per-visitor rate limits), `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` (bot check on enquiry forms), `SITE_ALLOW_INDEXING=true` (**production only**).

## 3. Build & release *(untested against real infrastructure)*

```bash
# 1. Backup first (see §6). 2. Apply migrations as a one-off job:
DATABASE_URL=… PAYLOAD_SECRET=… pnpm migration:run
# 3. Build the image (the build reads the database for the shared layout):
DATABASE_URL=… PAYLOAD_SECRET=… docker build \
  --secret id=database_url,env=DATABASE_URL --secret id=payload_secret,env=PAYLOAD_SECRET \
  --build-arg NEXT_PUBLIC_SERVER_URL=https://advanintegrated.in -t advantage-web:<git-sha> .
# 4. Deploy the new image; keep the previous tag for rollback.
# 5. Smoke test: /healthz, home, a service, a blog article, /sitemap.xml, an enquiry (sandbox recipient).
```

Verified locally: `docker build` with DB secrets, container health `healthy`, user `nextjs`, routes/redirects/404/image optimisation correct.

**Seed exclusions in production**: do not run `seed:bootstrap` or the importer against production without operator approval; the importer never overwrites records edited in the CMS unless `--force` is passed.

## 4. Caching

- Public pages render per request; every CMS read goes through the tagged data cache (`unstable_cache`), so database load stays low. CMS hooks call `revalidateTag(…, { expire: 0 })` on publish/unpublish/rename/delete and on global changes, which makes the next read a blocking cache miss — the first request after publishing is always fresh (verified by e2e). A pre-rendered page cache was removed because it served the previous version once after each publish (stale-while-revalidate).
- For CDN caching of HTML, use a short `s-maxage` with purge-on-publish only if you can call the CDN purge API from the same hooks; otherwise let HTML pass through and cache only static assets and media.
- Drafts/preview: `/next/preview` (editor session required) sets draft mode; responses are `no-store` and `noindex`.
- CDN: cache `/_next/static/*` and media long-term; respect origin `Cache-Control` for HTML; never cache `/admin`, `/api`, `/next/*`.
- After out-of-band writes (imports), call `POST /next/revalidate` with `x-revalidate-secret`.

## 5. Monitoring

- Uptime check on `/healthz` (verifies DB connectivity; returns 503 on failure).
- Alert on 5xx rate, response time, container restarts, DB CPU/connections/storage.
- Leads: alert when `delivery-jobs` has `failed`/`dead` items (visible on the admin dashboard).
- Field Core Web Vitals: Google Search Console CWV report / CrUX; optionally a RUM tool. Lab results are in `data/reports/lighthouse.md`.
- Logs contain no lead PII (delivery errors are reduced to codes). Keep log retention ≤ 30 days.

## 6. Backup & restore

- **Back up the database and the media bucket together** (same timestamp) — media rows reference object keys.
- PostgreSQL: managed daily snapshots + point-in-time recovery, retained ≥ 30 days, encrypted. Manual: `pg_dump -Fc "$DATABASE_URL" > advantage-$(date +%F).dump`.
- Media: bucket versioning + daily replication/sync to a second location.
- **Restore drill** (quarterly): restore DB dump into a scratch database, sync media to a scratch bucket, boot a container against them, run `pnpm migrate:validate -- --base-url=…`.

## 7. Rollback

- App: redeploy the previous image tag.
- Migrations: forward-only in practice. `down` methods exist but **a migration that drops or rewrites data is not safe to roll back merely because it has a down method** — restore from the pre-release backup instead.
- Content mistakes: Versions → restore previous version → publish.

## 8. Restart policy & scaling

`restart: unless-stopped` (Compose) / equivalent orchestrator policy; health check `/healthz` every 15 s. Scale horizontally only after moving rate limiting to a shared store and pinning the job runner to one instance.

## 9. Security controls

- **Roles** (enforced server-side for REST, GraphQL and the Local API): admin — everything; editor — create, edit and publish content; author — drafts only, may change published content only as a draft, edits only their own documents and uploads, sees version history of their own documents only, and any edit to a client/testimonial/team record returns it to *pending*; sales — leads only.
- **Sign-in**: 5 failed attempts lock an account for 15 minutes (the response does not reveal whether an account exists); deactivated accounts cannot sign in; with `TRUST_PROXY=true`, at most `LOGIN_RATE_LIMIT` (20) sign-ins and 5 password-reset requests per address per 15 minutes; 3 reset emails per account per hour.
- **Enquiry form**: same-origin JSON only, 32 KB limit, honeypot, minimum fill time, Turnstile when configured; `ENQUIRY_RATE_LIMIT` (5) per address and `ENQUIRY_GLOBAL_RATE_LIMIT` (60) site-wide per 10 minutes. Without `TRUST_PROXY=true` only the site-wide limit applies.
- **Content-Security-Policy**: enforced. Public pages use a per-request nonce with `'strict-dynamic'` (no inline scripts without the nonce); the admin, API and internal routes use a fixed policy. Adding a third-party script to the site requires adding its host to `src/lib/security/csp.ts`.
- **Rate limits are in memory** (one Node instance). When running several instances, move them to a shared store such as Redis.
- **Dependencies**: run `pnpm audit` before each release.
