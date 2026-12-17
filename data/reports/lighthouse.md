# Lighthouse lab results

Run: 2026-12-17T14:31:30.670Z · Target: http://localhost:3000 (local production build) · Lighthouse 13.9.0

Lab measurements on a developer machine (simulated throttling for mobile). They are not field data and not a ranking guarantee.

| Template | Path | Form | Perf | A11y | Best pr. | SEO | LCP (s) | CLS | TBT (ms) |
|---|---|---|---|---|---|---|---|---|---|
| home | / | mobile | 98 | 100 | 100 | 61 | 2.37 | 0.001 | 11 |
| hub | /services | mobile | 99 | 100 | 100 | 69 | 2.14 | 0.000 | 5 |
| service | /metro-advertising | mobile | 100 | 100 | 100 | 69 | 1.58 | 0.000 | 4 |
| case/work | /our-work | mobile | 99 | 100 | 100 | 69 | 2.16 | 0.000 | 7 |
| blog index | /blog | mobile | 99 | 100 | 100 | 61 | 2.22 | 0.000 | 7 |
| article | /blog/metro-branding-bengaluru | mobile | 100 | 100 | 100 | 61 | 1.36 | 0.000 | 5 |
| contact | /contact | mobile | 99 | 100 | 100 | 69 | 2.06 | 0.000 | 6 |
| home | / | desktop | 100 | 100 | 100 | 61 | 0.59 | 0.000 | 0 |
| hub | /services | desktop | 100 | 100 | 100 | 69 | 0.35 | 0.000 | 0 |
| service | /metro-advertising | desktop | 100 | 100 | 100 | 69 | 0.39 | 0.000 | 0 |
| case/work | /our-work | desktop | 100 | 100 | 100 | 69 | 0.37 | 0.000 | 0 |
| blog index | /blog | desktop | 100 | 100 | 100 | 61 | 0.34 | 0.000 | 0 |
| article | /blog/metro-branding-bengaluru | desktop | 100 | 100 | 100 | 61 | 0.35 | 0.000 | 0 |
| contact | /contact | desktop | 100 | 100 | 100 | 69 | 0.45 | 0.000 | 0 |

Note: SEO scores reflect `noindex` on non-production environments (SITE_ALLOW_INDEXING=false), which Lighthouse penalises by design.