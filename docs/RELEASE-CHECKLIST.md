# Production release checklist (human approval required)

Nothing here is automated. Each line needs a named approver and date.

## Content & identity
- [ ] Open questions in `OPEN-QUESTIONS.md` marked **gate** are answered
- [ ] Legal name, address, phone, email, hours verified in Site settings
- [ ] Team/leadership confirmed (spare-parts biographies remain excluded unless approved)
- [ ] Client logos, testimonials and campaign stories approved (records set to *Approved*)
- [ ] Marketing superlatives reviewed; legal pages reviewed by the client
- [ ] Editorial review queue in `data/reports/migration-report.md` worked through
- [ ] Media rights confirmed (or replaced) — migrated items are *unverified*

## SEO & redirects
- [ ] `pnpm migrate:validate -- --base-url=<staging>` passes (all legacy URLs, variants, sitemap)
- [ ] SEO titles written for the pages flagged “generic source title”
- [ ] Production: `SITE_ALLOW_INDEXING=true` **and** SEO settings → *Allow indexing*; staging stays blocked + password protected
- [ ] Google Search Console: verify property, submit `/sitemap.xml`, monitor coverage after launch

## Permissions & security
- [ ] Named administrator(s), editors, authors, sales users created; test accounts removed
- [ ] `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, DB and S3 credentials unique to production, stored in a secret manager
- [ ] Reverse proxy overwrites `X-Forwarded-For` with the client address; `TRUST_PROXY=true` and `TRUST_PROXY_HOPS` set
- [ ] Turnstile keys set (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`); a test enquiry succeeds
- [ ] After enabling indexing: `/robots.txt` shows the production rules and sitemap; `/llms.txt` lists services, pages and articles with https://advanintegrated.in links
- [ ] Browser console on home, a service page, an article and the contact page shows no CSP violations
- [ ] `/admin` access restricted at the proxy (IP allowlist/SSO) if required

## Integrations
- [ ] SMTP configured; lead recipients set on the form; test with a sandbox inbox (no live test leads to the client without approval)
- [ ] CRM/n8n webhook configured and tested with a sandbox endpoint
- [ ] Analytics: one mechanism (GTM *or* GA4) configured with consent; events verified in debug mode

## Environment & deployment
- [ ] Backups of current hosting and of the new DB/bucket taken; previous site kept available for rollback
- [ ] `pnpm migration:run` executed by the operator against production
- [ ] Image built from a tagged commit; CI green
- [ ] DNS/TLS cut-over plan approved; TTL lowered in advance
- [ ] Post-launch smoke test and 404/redirect monitoring for 2 weeks
