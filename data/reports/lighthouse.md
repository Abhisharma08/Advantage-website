# Lighthouse lab results

Run: 2026-12-17T06:51:22.185Z · Target: http://localhost:3000 (local production build) · Lighthouse 13.9.0

Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.

| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|---|
| home | / | mobile | 98 | 100 | 100 | 69 | 2.37 | 0.000 | 33 |
| hub | /services | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 30 |
| service | /metro-advertising | mobile | 100 | 100 | 100 | 69 | 0.92 | 0.000 | 28 |
| case/work | /our-work | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 28 |
| blog index | /blog | mobile | 98 | 100 | 100 | 69 | 2.31 | 0.000 | 27 |
| article | /blog/metro-branding-bengaluru | mobile | 100 | 100 | 100 | 69 | 0.91 | 0.000 | 28 |
| contact | /contact | mobile | 100 | 100 | 100 | 69 | 0.93 | 0.000 | 59 |
| home | / | desktop | 100 | 100 | 100 | 69 | 0.63 | 0.000 | 1 |
| hub | /services | desktop | 100 | 100 | 100 | 69 | 0.25 | 0.000 | 0 |
| service | /metro-advertising | desktop | 100 | 100 | 100 | 69 | 0.52 | 0.000 | 0 |
| case/work | /our-work | desktop | 100 | 100 | 100 | 69 | 0.25 | 0.000 | 0 |
| blog index | /blog | desktop | 100 | 100 | 100 | 69 | 0.60 | 0.000 | 0 |
| article | /blog/metro-branding-bengaluru | desktop | 100 | 100 | 100 | 69 | 0.53 | 0.000 | 0 |
| contact | /contact | desktop | 100 | 100 | 100 | 69 | 0.25 | 0.000 | 0 |

Note: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.