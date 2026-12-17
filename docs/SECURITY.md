# Security notes

| Area | Implementation | Verified by |
|---|---|---|
| Roles | admin / editor / author / sales; field-level role assignment admin-only; inactive users lose all access | `tests/int/access.int.spec.ts` |
| Publishing | Non-publishers cannot publish (any API) or unpublish (post-write check rolls back) | int + e2e editor workflow |
| Drafts | Public reads enforce `_status = published` via access control (Local API used with `overrideAccess: false`) | int: anonymous draft reads fail |
| Leads | No public create/read; sales can change status/notes only; submitted values immutable | int + e2e |
| Approval-gated content | Clients, testimonials, team readable publicly only when approved | int |
| Route ownership | Unique normalised key; reserved system paths; traversal/control characters rejected | unit + int |
| Redirects | Internal targets only, no loops/chains, reserved sources rejected | int |
| Auth | Lockout after 5 failures (15 min), 8 h sessions, `SameSite=Lax`, `Secure` in production; first user bootstraps admin, then admin-only user creation; users can read only themselves | int |
| CSRF/CORS | Payload `csrf`/`cors` restricted to `NEXT_PUBLIC_SERVER_URL`; enquiry endpoint rejects foreign `Origin` | e2e |
| Uploads | Allowlist (JPEG/PNG/WebP/AVIF/GIF/PDF/MP4), 50 MB, no SVG; migration sniffs magic bytes | code review |
| Rich text | Restricted Lexical features; link URLs validated (no `javascript:`/`data:`); no raw HTML or embeds; video embeds allowlisted + click-to-load | unit |
| Headers | CSP (report-only until approved), HSTS (prod), nosniff, frame-options, referrer & permissions policies | `curl -I` |
| Preview | Requires editor session; collection+id only (no open redirect); `no-store`, `noindex` | e2e (401 when anonymous) |
| Secrets | Server-side only; `.env` git-ignored; analytics settings hold public IDs only | review |
| Logging | Lead PII never logged; delivery errors stored as codes | int |

**MFA / SSO**: Payload 3 core has no built-in MFA. Recommended: put `/admin` behind the organisation’s identity provider at the proxy (e.g. Cloudflare Access / OAuth2 proxy) or add an OIDC strategy — client decision (#13).

**Known limitations**: in-memory rate limiter (single instance); CSP still allows `'unsafe-inline'` scripts (Next.js inline runtime + GTM) — move to nonces when enforcing.
