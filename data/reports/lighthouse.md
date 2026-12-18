# Lighthouse lab results

Run: 2026-12-18T09:09:20.459Z · Target: http://localhost:3000 (local production build) · Lighthouse 13.9.0

Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.

| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|---|
| home | / | mobile | 98 | 100 | 100 | 61 | 2.25 | 0.000 | 71 |
| hub | /services | mobile | 98 | 100 | 100 | 69 | 2.29 | 0.000 | 45 |
| service | /metro-advertising | mobile | 98 | 100 | 100 | 69 | 2.40 | 0.000 | 30 |
| case/work | /our-work | mobile | 98 | 100 | 100 | 69 | 2.32 | 0.000 | 29 |
| blog index | /blog | mobile | 98 | 100 | 100 | 61 | 2.26 | 0.000 | 34 |
| article | /blog/metro-branding-bengaluru | mobile | 100 | 100 | 100 | 61 | 1.36 | 0.000 | 29 |
| contact | /contact | mobile | 99 | 100 | 100 | 69 | 2.02 | 0.000 | 31 |
| home | / | desktop | 100 | 100 | 100 | 61 | 0.61 | 0.000 | 0 |
| hub | /services | desktop | 100 | 100 | 100 | 69 | 0.58 | 0.000 | 0 |
| service | /metro-advertising | desktop | 100 | 100 | 100 | 69 | 0.39 | 0.000 | 0 |
| case/work | /our-work | desktop | 100 | 100 | 100 | 69 | 0.62 | 0.000 | 0 |
| blog index | /blog | desktop | 100 | 100 | 100 | 61 | 0.55 | 0.000 | 0 |
| article | /blog/metro-branding-bengaluru | desktop | 100 | 100 | 100 | 61 | 0.36 | 0.000 | 0 |
| contact | /contact | desktop | 100 | 100 | 100 | 69 | 0.47 | 0.000 | 0 |

Note: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.