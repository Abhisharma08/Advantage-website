# Open questions & approval gates

Status as of 18 December 2026. The current go-live list is in [HANDOVER.md](HANDOVER.md#before-go-live).

None of these block local implementation. Items marked **gate** must be answered before production.

| # | Topic | Finding on the current site | Needed from client | Gate |
|---|---|---|---|---|
| 1 | Team / leadership | About page shows Tarun Gandhi & Harish Kothari with spare-parts biographies and `@sparecare.in` emails | Confirm or replace with verified AD Vantage leadership; until then no team is shown | **gate** |
| 2 | Business hours | Header/offcanvas: Mon–Fri 9:00–18:00 (Sat–Sun by appointment); Contact page: Mon–Fri 10:00–18:00 | Which hours are correct? Seeded as “to be confirmed” in Site settings notes; contact page shows the Contact-page version pending confirmation | **gate** |
| 3 | Legal company name | Privacy policy: “AD Vantage Integrated Marketing”; title tags vary (“Advan Integrated”, “AD Vantage Marketing”) | Registered legal name for structured data and legal pages | **gate** |
| 4 | Email domains | Contact: `nhrao@advanintegrated.in`; privacy policy: `info@advanintegrated.in` | Which address receives enquiries / privacy requests | **gate** |
| 5 | Client logos (25) | Displayed as “Proudly bonded with” | **Resolved 2026-12-17:** all 25 logos approved for display by AD Vantage | — |
| 6 | Testimonials (3) | Amar Mishra, Jyothi Jain, Aadesh Rawal — “Client”, no company | **Resolved 2026-12-18:** all 3 approved for display by AD Vantage | — |
| 7 | Case studies | 18 campaign articles name brands (Hero MotoCorp, TVS, JioMart, …) | Confirm each client approves public use; metrics are not shown | **gate** |
| 8 | Experiential vs “experimental” | URL `/experimental-marketing-agency-in-india`; title says Experiential | Keep URL, visible term “Experiential Marketing” (implemented) | — |
| 9 | Events/exhibitions | Home portfolio shows corporate events/MICE; only “Exhibition Venue Branding” exists as a service | Is events/exhibitions a primary service category? | — |
| 10 | Marketing superlatives | “best”, “top”, “leading”, “#1”-style claims throughout service copy | Approve or soften claims (copy migrated as-is, flagged for review) | **gate** |
| 11 | Corporate profile | `Corporate-Profile-AD-Vantage-V11.2025.pdf` | Confirm current version and that it may be indexed | — |
| 12 | Media rights | Campaign/portfolio photos and hero images | Confirm rights; media imported with rights = “unverified” | **gate** |
| 13 | CMS roles | — | Named administrator, editors, authors, lead managers; review process; scheduled publishing needed? | **gate** |
| 14 | Hosting | — | Production infra, domain/DNS, managed Postgres, bucket, CDN, backup policy | **gate** |
| 15 | Integrations | Old site posts to `/index/_SideForm` with reCAPTCHA; GTM `GTM-P2ZMZ4QW` present | Lead email recipients, CRM/n8n endpoint, GA4/GTM account, consent & retention policy | **gate** |
| 16 | SEO baseline | PageSpeed quota prevented field metrics in the prior audit | GSC/GA4 exports, top landing pages, backlink list | — |
| 17 | Spelling/readability | e.g. “Marketting”, “What our clients says”, “Flangee” | “What our clients says” and missing sentence spaces corrected; others recorded in the migration report (facts unchanged) | — |
