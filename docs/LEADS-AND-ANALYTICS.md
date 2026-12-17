# Enquiries, lead delivery & analytics

## Enquiry flow

`EnquiryFormClient` → `POST /api/enquiry` (same-origin only, JSON, ≤ 32 KB) → rate limit (5 per 10 min per hashed IP; in-memory) → `submitEnquiry()`:

1. Envelope validation (zod); honeypot field must be empty.
2. Fields validated **against the form definition** (only `name, company, email, phone, service, budget, timeline, message, consent` exist); service must be a published, offered service.
3. Anti-spam: minimum fill time 2.5 s; optional Cloudflare Turnstile verification (`TURNSTILE_SECRET_KEY`).
4. Idempotency: `dedupeKey = hash(formKey + client idempotency key)`; retries return the original lead ID.
5. **Durable insert** of the lead (consent version/time, landing path, referrer origin+path, sanitised UTM). The success message is shown only after this succeeds.
6. Outbox jobs created per enabled channel; processed immediately (fire-and-forget) and every minute by the Payload job `processLeadDelivery`. Exponential backoff from 1 min, max 6 attempts, then `dead`. Errors are stored as codes only.

Channels are **disabled by default**: email needs `SMTP_*` + `LEAD_EMAIL_ENABLED=true` + recipients on the form; webhook needs `LEAD_WEBHOOK_URL` + *webhookEnabled* on the form.

### Webhook payload (CRM / n8n)

`POST LEAD_WEBHOOK_URL`, headers `idempotency-key: <leadId>`, optional `authorization: Bearer <LEAD_WEBHOOK_SECRET>`:

```json
{ "leadId": "ADV-20261217-1A2B3C4D", "createdAt": "…", "name": "…", "company": "…", "email": "…", "phone": "…",
  "service": "Metro Branding in India", "budget": null, "timeline": null, "message": "…", "sourcePath": "/metro-advertising",
  "utm": { "source": "google", "medium": "cpc", "campaign": "…", "term": null, "content": null } }
```

## Analytics events

Loaded only when SEO settings → analytics mode is GTM **or** GA4 (never both), and only after consent when *requireConsent* is on. All events go to `dataLayer`; values containing `@` are dropped; no names, emails, phones or messages are ever sent.

| Event | When | Parameters |
|---|---|---|
| `generate_lead` | After the server confirms a new lead (once per lead ID; not on duplicates) | `lead_id`, `form_id`, `page_type`, `service_group`, `cta_location` |
| `click_to_call` | Click on any `tel:` link | `source_page`, `cta_location` |
| `click_whatsapp` | Click on a `wa.me` link | `source_page`, `cta_location` |
| `view_case_study` | Case study or campaign-story detail view | `project` (path), `type` |
| `download_profile` | Click on the corporate profile / PDF download | `source_page`, `cta_location` |
| `form_error` | Rejected submission | `form_id`, `category` (`validation`, `spam`, `rateLimit`, `network`, `http_5xx`) |

Mark `generate_lead` as a key event in GA4 after setup. Verify with GTM Preview / GA4 DebugView before launch.

## Retention

Define with the client (open question #15). Suggested: delete or anonymise leads after 24 months; delivery jobs after 90 days. Exports only by authorised users.
