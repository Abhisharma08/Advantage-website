# Migration validation report

Generated: 2026-12-17T07:21:54.679Z · HTTP checks against http://localhost:3000

## Reconciliation

| Measure | Count |
|---|---|
| crawlRequested | 97 |
| crawlHtml200 | 95 |
| discoveredUniquePages | 89 |
| variantsNormalised | 6 |
| publishedRoutes | 89 |
| redirects | 1 |
| migrationRecords | 138 |
| reviewNeeded | 130 |
| editorModifiedSkipped | 0 |
| errors | 0 |
| mediaDownloaded | 306 |
| mediaFailed | 4 |

Unresolved source URLs: /index/Details (404)

## Legacy routes owned in the new site

All 89 legacy pages resolve to a published document at their exact legacy path.

## Appendix checklist (91 URLs)

Every appendix URL resolves (directly, via case/slash/encoding normalisation, or via redirect).

## Article dates

All 40 publication dates preserved.

Articles without cover image: none

## Old sitemap vs new routes

- Old sitemap pages missing in new site: none
- New published routes not in old sitemap (2): /blog/what-is-retail-branding-benefits-customer-engagement, /blog/what-is-brand-activation-importance-benefits-growth

## Media

- referenced: 310
- ok: 306
- rejected: 1
- errors: 3
- uniqueHashes: 306
- bytes: 18527415

Failed source files:
- https://advanintegrated.in/images/blog/apollo_fos.jpg — HTTP 404
- https://advanintegrated.in/images/client/jbm.jbm — HTTP 404
- https://advanintegrated.in/images/service/the-best-outdoor-hoarding-ads-in-india-dial-91-8610810262.webp — HTTP 404
- https://advanintegrated.in/images/ad-vantage-promo-vdo.mp4 — Too large

## HTTP: published pages (89)

All 89 published pages return 200 with exactly one H1, a title, a meta description and a self-canonical.

## HTTP: variants & redirects

- ✅ /blog/two-brands-two-strategies-how-in-store-branding-can-make%E2%80%94or-break%E2%80%94your-retail-success: 200 (same resource as /blog/two-brands-two-strategies-how-in-store-branding-can-make—or-break—your-retail-success)
- ✅ /Contact: 308 → /contact (1 hop, final 200)
- ✅ /experimental-marketing-agency-in-india/: 308 → /experimental-marketing-agency-in-india (1 hop, final 200)
- ✅ /index: 308 → / (1 hop, final 200)
- ✅ /mall-activation-services/: 308 → /mall-activation-services (1 hop, final 200)
- ✅ /privacy-policy/: 308 → /privacy-policy (1 hop, final 200)
- ✅ /METRO-ADVERTISING: 308 → /metro-advertising (1 hop, final 200)
- ✅ /index (redirect record): 308 → /
- ✅ /unknown-path: status 404 (must be a real 404, not a redirect to home)

## HTTP: sitemap

- ✅ 89 page URLs (expected 89), 1 file URLs

## Editorial review queue (130 records)

- **pages:/terms-conditions** (pages): Legal text migrated verbatim; requires client/legal review (do not invent clauses).
- **pages:/privacy-policy** (pages): Legal text migrated verbatim; requires client/legal review (do not invent clauses).
- **pages:/contact** (pages): Business hours conflict on source (9–6 vs 10–6); contact-page hours used pending confirmation.
- **pages:/client** (pages): Generic source <title> ("Advan Integrated"); new SEO title needs approval. · Source <title> was generic (“Advan Integrated”); fallback title used — write an approved SEO title.
- **pages:/our-work** (pages): Generic source <title> ("Advan Integrated"); new SEO title needs approval. · Portfolio photos are 400×284 thumbnails on the source; request high-resolution originals. · Source <title> was generic (“Advan Integrated”); fallback title used — write an approved SEO title.
- **pages:/about** (pages): Team section (Tarun Gandhi, Harish Kothari) contains biographies about spare-parts operations and external-domain emails (tarun.gandhi@sparecare.in, harish.kothari@sparecare.in); excluded from public migration pending approval. · Team section excluded (spare-parts biographies / external emails) pending client approval.
- **pages:/** (pages): Testimonials (Amar Mishra, Jyothi Jain, Aadesh Rawal) lack verifiable company/role; imported as pending approval. · Home composed from source sections; section headings/ordering need approval. · Hero photo taken from the Exhibition Venue Branding page (India Wood / Hettich roadside branding) — confirm usage. · Promo video (>60 MB) not imported — supply a web-optimised MP4 (≤10 MB) to enable the video hero. · Home “About Us” now pairs the source copy with the About page “Our story” photo; CTA label “More about AD Vantage” is new. · Hero slider: slide headings are the taglines from the Metro, Inshop and Dealer Activation pages (trimmed; dealer tagline condensed from “Dealer activation services that empower dealers & hike your sales”); button labels are new. · “From the blog” section heading is new; “LETS WORK TOGETHER” recased to sentence case.
- **forms:form:enquiry** (forms): Confirmation and consent wording are new interface copy — approve with privacy policy.
- **posts:/blog/why-customers-love-brands-that-stay-fresh-with-retail-branding-trends** (posts): Related services assigned by keyword — review.
- **posts:/blog/when-beauty-meets-purpose-framing-a-retail-branding-strategy-that-works** (posts): Related services assigned by keyword — review.
- **posts:/blog/what-is-retail-branding-benefits-customer-engagement** (posts): Related services assigned by keyword — review.
- **posts:/blog/what-is-brand-activation-importance-benefits-growth** (posts): Related services assigned by keyword — review.
- **posts:/blog/two-brands-two-strategies-how-in-store-branding-can-make—or-break—your-retail-success** (posts): Related services assigned by keyword — review.
- **posts:/blog/turning-festive-season-into-footfall-season-how-smart-retail-branding-wins-big-in-india** (posts): Related services assigned by keyword — review.
- **posts:/blog/top-fashion-retail-branding-secrets-every-store-should-know** (posts): Related services assigned by keyword — review.
- **posts:/blog/strengthening-hero-motocorps-bond-with-mechanics-he-mechanic-pgm-meeting-campaign** (posts): Campaign story for Hero MotoCorp: confirm client approval before promoting under Our Work.
- **posts:/blog/retail-design-expense-or-investment-in-brand-growth** (posts): Related services assigned by keyword — review. · Title spacing corrected (“ ?” → “?”).
- **posts:/blog/retail-branding-in-tier2n3indian-cities-common-mistakes-and-smarter-strategies** (posts): Related services assigned by keyword — review.
- **posts:/blog/retail-branding-for-gen-z-what-modern-consumers-expect** (posts): Related services assigned by keyword — review.
- **posts:/blog/retail-activation-engagement** (posts): Related services assigned by keyword — review.
- **posts:/blog/mistakes-to-avoid-when-hiring-outdoor-advertising-companies** (posts): Related services assigned by keyword — review.
- **posts:/blog/metro-branding-bengaluru** (posts): Related services assigned by keyword — review.
- **posts:/blog/karunya-university-strengthens-its-brand-footprint-in-coimbatore-with-advantage** (posts): Campaign story for Karunya University: confirm client approval before promoting under Our Work.
- **posts:/blog/how-to-choose-the-right-retail-branding-agency-in-india-a-complete-guide** (posts): Related services assigned by keyword — review.
- **posts:/blog/how-sustainable-retail-branding-attracts-and-retains-customers** (posts): Related services assigned by keyword — review.
- **posts:/blog/how-retail-experience-design-agencies-use-psychology-to-drive-sales** (posts): Related services assigned by keyword — review.
- **posts:/blog/how-advantage-strengthened-brand-identity-for-dr-mohans-diabetes-specialities-centre** (posts): Campaign story for Dr. Mohan’s Diabetes Specialities Centre: confirm client approval before promoting under Our Work.
- **posts:/blog/how-advantage-drives-real-results-with-taxi-wrap-advertising-in-india** (posts): Related services assigned by keyword — review.
- **posts:/blog/flushing-the-competition-ad-vantage-elevates-toto-retail-presence-with-premium-branding** (posts): Campaign story for TOTO: confirm client approval before promoting under Our Work.
- **posts:/blog/empowering-spring-fit-a-nationwide-dealer-branding-transformation-by-advantage** (posts): Campaign story for Springfit: confirm client approval before promoting under Our Work.
- **posts:/blog/empowering-learning-how-advantage-amplified-buddy-guru-brand-presence-in-bangalore** (posts): Campaign story for Buddy Guru: confirm client approval before promoting under Our Work.
- **posts:/blog/driving-buzz-ad-vantage-fuels-excitement-for-tvs-with-a-dynamic-on-ground-activation** (posts): Campaign story for TVS Motor Company: confirm client approval before promoting under Our Work.
- **posts:/blog/customer-expectations-unveiled-what-they-really-want-from-modern-showroom-experiences** (posts): Related services assigned by keyword — review.
- **posts:/blog/branding-agency-bangalore** (posts): Related services assigned by keyword — review.
- **posts:/blog/brand-activation-bangalore** (posts): Related services assigned by keyword — review.
- **posts:/blog/beyond-a-makeover-what-really-happens-when-retail-store-branding-drives-footfall** (posts): Related services assigned by keyword — review.
- **posts:/blog/best-fos-agency-in-india** (posts): Related services assigned by keyword — review.
- **posts:/blog/atoz-execution-ad-vantage-lights-up-sip-abacus-with-nationwide-flangee-board-branding** (posts): Campaign story for SIP Abacus: confirm client approval before promoting under Our Work.
- **posts:/blog/amplifying-idfc-first-bharat-limited-reach-through-innovative-medical-pouch-advertising** (posts): Campaign story for IDFC FIRST Bharat: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-strengthens-tvs-credits-neighbourhood-presence-in-chennai-through-hyperlocal-brand-activation** (posts): Campaign story for TVS Credit: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-jio-mart-driving-digital-commerce-through-whatsapp-shopping** (posts): Campaign story for JioMart: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-hero-motocorp-powering-the-asli-hero-movement** (posts): Campaign story for Hero MotoCorp: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-executes-a-high-impact-sampling-campaign-for-british-biologicals** (posts): Campaign story for British Biologicals: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-empowers-young-women-entrepreneurs-through-strategic-ground-activation** (posts): Campaign story for Going to School: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-elevates-glampies-brand-awareness-through-targeted-rwa-digital-display-advertising** (posts): Campaign story for Glampies: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-elevates-3m-car-care-brand-visibility-through-in-shop-branding** (posts): Campaign story for 3M Car Care: confirm client approval before promoting under Our Work.
- **posts:/blog/advantage-boosts-slurrp-farms-reach-with-targeted-wet-sampling-campaign** (posts): Campaign story for Slurrp Farm: confirm client approval before promoting under Our Work.
- **posts:/blog/ad-vantage-blueprint-for-karunya-university-brand-transformation** (posts): Campaign story for Karunya University: confirm client approval before promoting under Our Work.
- **services:/tricycle-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/train-advertising-agency** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/society-activations-rwa-branding** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/skywalk-advertising-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/shop-to-shop-activity-marketing** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/school-and-college-activations** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/roadshow-advertising-agency** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/retail-branding-agency-in-india** (services): Generic source <title> ("Advan Integrated"); new SEO title needs approval. · Contains marketing superlatives (best/top/leading) — approve or soften. · Card summary derived from the first paragraph — shorten/approve. · Source <title> was generic (“Advan Integrated”); fallback title used — write an approved SEO title.
- **services:/product-sampling-agency** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/petrol-bunk-hoardings** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/outdoor-hoarding-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/outdoor-advertising-agency-bangalore** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/no-parking-boards-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/newspaper-inserts-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/metro-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/mall-activation-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/it-park-corporate-activations-bangalore** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/inshop-branding-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/hypermarket-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/guerilla-marketing-agency-india** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/flyer-pamphlet-distribution-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/feet-on-street-marketing-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/experimental-marketing-agency-in-india** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/exhibition-venue-branding-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/digital-signage-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/digital-ooh-advertising-agency** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/digital-brand-activation-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/dealer-activation-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/canopy-kiosk-activities-marketing** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/cab-advertising-services** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/bus-shelter-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/bus-advertising-agency** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/brand-activation-services** (services): Heading case normalised: “For impressions that are THE BEST” → sentence case. · Heading case normalised: “OUR BRAND ACTIVATION STRATEGIES” → sentence case. · Contains marketing superlatives (best/top/leading) — approve or soften. · Card summary derived from the first paragraph — shorten/approve.
- **services:/auto-rickshaw-hood-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/app-marketing-agency-in-india** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/apartments-advertising-in-india** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/airline-branding-airport-advertising** (services): Contains marketing superlatives (best/top/leading) — approve or soften.
- **services:/3d-hoardings-advertising** (services): Generic source <title> ("Advan Integrated"); new SEO title needs approval. · Contains marketing superlatives (best/top/leading) — approve or soften. · Source <title> was generic (“Advan Integrated”); fallback title used — write an approved SEO title.
- **testimonials:testimonial:/aadesh-rawal** (testimonials): Testimonial lacks verifiable company/role; hidden until approved.
- **testimonials:testimonial:/jyothi-jain** (testimonials): Testimonial lacks verifiable company/role; hidden until approved.
- **testimonials:testimonial:/amar-mishra** (testimonials): Testimonial lacks verifiable company/role; hidden until approved.
- **clients:client:story:Dr. Mohan’s Diabetes Specialities Centre** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:TOTO** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Springfit** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Buddy Guru** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:TVS Motor Company** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:SIP Abacus** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:IDFC FIRST Bharat** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:TVS Credit** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:JioMart** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Hero MotoCorp** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:British Biologicals** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Going to School** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Glampies** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:3M Car Care** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Slurrp Farm** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:story:Karunya University** (clients): Client named in campaign article; confirm permission for public case-study use.
- **clients:client:examroom** (clients): Client logo/name needs usage approval.
- **clients:client:ss** (clients): Client logo/name needs usage approval.
- **clients:client:jbm** (clients): Client logo/name needs usage approval.
- **clients:client:wowmomo** (clients): Client logo/name needs usage approval.
- **clients:client:woodzon** (clients): Client logo/name needs usage approval.
- **clients:client:wipro** (clients): Client logo/name needs usage approval.
- **clients:client:wildbean** (clients): Client logo/name needs usage approval.
- **clients:client:tvs** (clients): Client logo/name needs usage approval.
- **clients:client:timken** (clients): Client logo/name needs usage approval.
- **clients:client:taggd** (clients): Client logo/name needs usage approval.
- **clients:client:revolt** (clients): Client logo/name needs usage approval.
- **clients:client:raymond** (clients): Client logo/name needs usage approval.
- **clients:client:plumgood** (clients): Client logo/name needs usage approval.
- **clients:client:nbc** (clients): Client logo/name needs usage approval.
- **clients:client:jbl-logo** (clients): Client logo/name needs usage approval.
- **clients:client:hul** (clients): Client logo/name needs usage approval.
- **clients:client:hikoki** (clients): Client logo/name needs usage approval.
- **clients:client:hewlet** (clients): Client logo/name needs usage approval.
- **clients:client:hearzap** (clients): Client logo/name needs usage approval.
- **clients:client:ei** (clients): Client logo/name needs usage approval.
- **clients:client:continental** (clients): Client logo/name needs usage approval.
- **clients:client:ariseNshine** (clients): Client logo/name needs usage approval.
- **clients:client:agrimlogo** (clients): Client logo/name needs usage approval.
- **clients:client:virgo_logo** (clients): Client logo/name needs usage approval.
- **clients:client:vegacity** (clients): Client logo/name needs usage approval.
