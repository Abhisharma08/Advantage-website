# Lighthouse lab results

Run: 2026-12-18T08:55:50.494Z · Target: http://localhost:3000 (local production build) · Lighthouse 13.9.0

Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.

| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|---|
| home | / | mobile | 98 | 100 | 100 | 61 | 2.34 | 0.001 | 75 |
| hub | /services | mobile | 98 | 100 | 100 | 69 | 2.27 | 0.000 | 30 |
| service | /metro-advertising | mobile | 98 | 100 | 100 | 69 | 2.40 | 0.000 | 33 |
| case/work | /our-work | mobile | 98 | 100 | 100 | 69 | 2.32 | 0.000 | 32 |
| blog index | /blog | mobile | 98 | 100 | 100 | 61 | 2.32 | 0.000 | 24 |
| article | /blog/metro-branding-bengaluru | mobile | 100 | 100 | 100 | 61 | 1.36 | 0.000 | 20 |
| contact | /contact | mobile | 99 | 100 | 100 | 69 | 2.02 | 0.000 | 33 |
| home | / | desktop | 100 | 100 | 100 | 61 | 0.61 | 0.000 | 0 |
| hub | /services | desktop | 100 | 100 | 100 | 69 | 0.57 | 0.000 | 0 |
| service | /metro-advertising | desktop | 100 | 100 | 100 | 69 | 0.39 | 0.000 | 0 |
| case/work | /our-work | desktop | 100 | 100 | 100 | 69 | 0.69 | 0.000 | 0 |
| blog index | /blog | desktop | 100 | 100 | 100 | 61 | 0.55 | 0.000 | 0 |
| article | /blog/metro-branding-bengaluru | desktop | 100 | 100 | 100 | 61 | 0.36 | 0.000 | 0 |
| contact | /contact | desktop | 100 | 100 | 100 | 69 | 0.48 | 0.000 | 0 |

Note: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.