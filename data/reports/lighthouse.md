# Lighthouse lab results

Run: 2026-12-17T06:13:29.439Z · Target: http://localhost:3000 (local production build) · Lighthouse 13.9.0

Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.

| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|---|
| home | / | mobile | 98 | 100 | 100 | 69 | 2.28 | 0.000 | 36 |
| hub | /services | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 64 |
| service | /metro-advertising | mobile | 100 | 100 | 100 | 69 | 0.92 | 0.000 | 64 |
| case/work | /our-work | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 29 |
| blog index | /blog | mobile | 99 | 100 | 100 | 69 | 2.26 | 0.000 | 28 |
| article | /blog/metro-branding-bengaluru | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 28 |
| contact | /contact | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 29 |
| home | / | desktop | 100 | 100 | 100 | 69 | 0.59 | 0.000 | 0 |
| hub | /services | desktop | 100 | 100 | 100 | 69 | 0.24 | 0.000 | 0 |
| service | /metro-advertising | desktop | 100 | 100 | 100 | 69 | 0.51 | 0.000 | 0 |
| case/work | /our-work | desktop | 100 | 100 | 100 | 69 | 0.53 | 0.000 | 0 |
| blog index | /blog | desktop | 100 | 100 | 100 | 69 | 0.55 | 0.000 | 0 |
| article | /blog/metro-branding-bengaluru | desktop | 100 | 100 | 100 | 69 | 0.53 | 0.000 | 0 |
| contact | /contact | desktop | 100 | 100 | 100 | 69 | 0.25 | 0.000 | 0 |

Note: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.