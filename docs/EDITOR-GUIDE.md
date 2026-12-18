# Editor & administrator guide

Sign in at **/admin**. What you can do depends on your role:

| Role | Can |
|---|---|
| Administrator | Everything, including users/roles, SEO & analytics settings, redirects, migration records |
| Editor | Create, edit and **publish** pages, services, articles, case studies; media; navigation, footer, site settings |
| Author | Create and edit **their own drafts**; cannot publish or unpublish |
| Sales | Read leads and update their status/notes only |

![Dashboard](images/admin-dashboard.png)

The dashboard shows drafts awaiting review, recently updated articles and (for admin/sales) new leads.

---

## Create a new page

1. **Pages → Create new**. Enter a **Title** and a **Slug** in the sidebar (e.g. `retail-audits` → `/retail-audits`). Optional **Parent** nests it (`/parent/retail-audits`). The computed **Path** shows the public URL; if it is already used anywhere on the site you get an error.
2. **Content → Page sections → Add**. Start with a **Hero** (tick *Use as the page H1*). Then add sections such as *Rich text*, *Text & image*, *Feature list*, *Service cards*, *Gallery*, *FAQ*, *Banner / call to action*, *Contact / enquiry form*.
3. Reorder with the drag handle, and use the **⋯** menu on a section to **duplicate** or **remove** it. Each section has *Section settings* (background, spacing, anchor ID).
4. **SEO tab**: title (50–60 characters), description (120–160), share image. The preview shows how it will look in search. Leave *noindex* off for normal pages.
5. **Preview**: click the eye icon for **Live Preview** at mobile/tablet/desktop widths. Changes refresh as you save. The preview shows a “Preview mode” banner and is never public or indexed.
6. Click **Publish changes**. (Authors: click *Save draft* and ask an editor to publish.)

![Page sections in the home page](images/admin-home-sections.png)

![Live preview](images/admin-live-preview.png)

## Page banners

Inner pages open with a photo banner behind the title. Pages use a **Hero** section with the **Banner** variant; services, articles and case studies use the **Banner image** field in the sidebar. If no banner is set, the **Default banner** from Site settings → Identity is used. Choose wide, dark-enough photos — the title is white.

## Section styles

- **Testimonial list → Variant**: *Carousel* shows one quote at a time in a navy panel with previous/next buttons (it never moves on its own); *Grid* and *List* show all quotes. Only approved testimonials appear.

- **Rich text → Width**: *Readable column* (centred), *Wide*, or *Long document with contents list* — used on the legal pages: an “On this page” list of the H2 headings beside the text (collapsible on phones). Use H2 for each main section so it appears in the list.

- **Feature list → Style**: *Grid of cards*; *List* (icon beside title, e.g. service pages); *Green panel* (e.g. “Our brand activation strategies”); *Tinted cards beside the intro* (About → Mission / Vision); *Cards with green edge beside a photo* (About → Our Story). Each has an optional green **Eyebrow** label.
- **Text & image → Side panel**: leave the photo empty and fill the side panel to show a tinted checklist box instead.
- Bulleted lists in content sections show as green ticks; lists of six or more flow into columns.
- **Banner / call to action** with background **Brand** is the green rounded band (“For impressions that are the best”).
- **Rich text → Button below the text** adds a green pill button under a text section.
- **Enquiry form → Layout**: *Contact cards left, form right* (home) or *Form left, detailed info cards right* (contact page).
- **Contact details → Show map**: shows the embedded Google map from **Site settings → Address → Google Maps embed link** (Google Maps → Share → Embed a map → copy only the `src` link). Without that link, a “Show map” button loads a map of the address on request.
- **Service cards → Variant**: *Photo tiles* (services as a photo grid) or *Group index* (one photo card per service group with its count; each card jumps to the section whose **Anchor ID** equals the group key, e.g. `brand-activation`). The /services page uses a group index, then one chapter per group.
- **Service pages** open with the service photo (the cover image, or the first section’s photo/clip) beside the title; the first text section becomes the overview, and “More in {group}” shows sibling services as photo tiles (cover image, else banner image).
- The header **Request a quote** button opens the enquiry form in a side panel; without JavaScript it links to the contact form.
- The blog has a search box (`/blog?search=…`); search result views are not indexed by search engines.
- Client logos show only for clients whose **Approval status** is *Approved*.

## Hero video

A hero can play a muted background video over its photo. **Video** is used on tablets and desktops (MP4, about 10 MB or less); **Video for phones** is an optional lighter, upright version (e.g. 412×640, about 4 MB). Without a phone version, phones show the photo. Visitors who prefer reduced motion or have data saver on always see the photo.

## Home page slider

The home page Hero section uses the **Slider** variant. The hero's own fields are slide 1 (it carries the page H1). Open **Slider → Additional slides** to add, reorder (drag) or remove slides (up to 5 extra). Each slide needs a heading and a landscape photo at least 1600 px wide — set the focal point on the photo. Turn **Advance automatically** off to make the slider manual, or change **Seconds per slide**. Visitors can always pause, go back or pick a slide; auto-rotation stops while the slider is hovered or focused and never runs for people who prefer reduced motion. Any other page can use the Slider variant too.

## Create a service

1. **Services → Create new**. Fill **Title** (page H1, e.g. “Metro Branding in India”), **Navigation label** (short name used in menus, e.g. “Metro Branding”) and a 1–2 sentence **Summary** (used on cards).
2. In the sidebar pick the **Group** (Retail Branding, Brand Activation, Outdoor Ads). Services appear automatically on the services route map and on their group’s hub.
3. Add **Formats** and **Deliverables** only if they are factual.
4. **Page sections**: add Text & image sections with real campaign photos.
5. **Relations**: link related services and the case studies or campaign articles that show this work; they appear as “Related work”.
6. Set SEO, preview and publish. Add it to **Header & navigation → Services menu** if it should appear in the menu.

![Service editor](images/admin-service-edit.png)

New services get a root-level URL (`/<slug>`). Do not create a second copy under `/services/<slug>`.

## Publish a blog article

1. **Blog articles → Create new**. Title, **Slug** (becomes `/blog/<slug>`), **Excerpt**, **Cover image**, then write the **Body** using headings (H2/H3), lists and links. Insert images from the media library with alt text.
2. Sidebar: **Display type** — *Insight article* or *Campaign story* (campaign stories are also listed under Our Work). Set **Published at**; for real updates set **Content updated at**.
3. **Relations**: categories, client, related services, related case studies.
4. Preview, then publish.
5. **Do not change the slug of a published article** unless necessary. If you do, the old URL is automatically redirected to the new one.

## Create a case study

**Case studies → Create new** (URL `/our-work/<slug>`). Choose an **approved client**, add the real campaign information (challenge, planning, execution), deliverables and a captioned gallery. Under **Results**, enter only verified metrics with a measurement note and tick *approved* — unapproved metrics are never shown.

## Clients, testimonials and team

Records start as **Pending approval** and are hidden from the public site. An editor sets **Approved for publication** once the client has given permission (record the evidence in the notes field). Logo clouds, testimonial lists and team grids show only approved records.

## Navigation, footer and contact details

- **Website Settings → Header & navigation**: top-level items, the Services menu (groups with links), the quote button. Pick pages with the relation picker so links follow URL changes.
- **Footer**: headline, link columns, legal links.
- **Site settings**: business name, phone, WhatsApp, email, address, hours, markets served, logos, favicon, corporate profile PDF. **Update contact details once here** — header, footer, contact page and structured data all update.

![Site settings](images/admin-site-settings.png) ![Navigation](images/admin-header-navigation.png)

After saving, check the change on desktop and mobile.

## Handle leads (admin / sales)

**Lead Management → Leads** lists enquiries (newest first). Open a lead to see the details, the page it came from and UTM attribution. Update **Status** (new → contacted → qualified → won/lost/spam) and add **internal notes**; submitted details cannot be edited. **Delivery state** shows whether email/CRM delivery succeeded; problems are listed under *Lead delivery jobs*. Export only if you are authorised, and follow the retention policy.

![Leads](images/admin-leads.png)

## Correct a published page safely

Work in a draft (*Save draft*): the public page keeps showing the published version until you publish. Use **Versions** to compare and restore earlier versions — restoring creates a draft; publish it to make it live.

## Redirects

**SEO & Redirects → Redirects**. Renamed pages get redirects automatically. To add one manually, choose the old path and the target document (preferred) or an internal path. Loops and chains are rejected. Keep redirects at least a year — preferably indefinitely. Never delete a search-relevant page without a redirect review.

![Redirects](images/admin-redirects.png)

## Media

Upload JPEG/PNG/WebP/AVIF/GIF, PDF or MP4 (SVG is not accepted). Always write **alt text** that describes the image, or tick *Decorative*. Set the **focal point** so crops keep the subject. Record rights/consent under *Rights & provenance*; migrated images are marked *unverified* until confirmed.

## robots.txt and llms.txt

Both are generated automatically and update when you publish:

- **/robots.txt** tells search engines what to crawl. On the live site it allows all public pages, hides the admin, API and blog search results, and points to the sitemap. Any non-production copy blocks everything.
- **/llms.txt** is a plain-text guide for AI assistants (ChatGPT, Claude, Perplexity and others): company summary and contact details, every service grouped, the main pages and the 15 latest articles, with links. It is built from published content only. The summary comes from **Site settings → Description**; each line uses the page’s summary or SEO description.
- **SEO settings → AI crawlers** controls AI bots in robots.txt: *Allow all* (default), *Allow AI search and answers; block model training*, or *Block all AI crawlers* (also hides llms.txt).

Both appear only when the site is indexable (SEO settings → *Allow indexing* and the production environment setting).

