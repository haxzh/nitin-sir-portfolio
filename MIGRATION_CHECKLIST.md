# nittinka.com migration checklist

Target: keep **nittinka.com** as the final public domain, but retire the old website only after the replacement is complete and verified.

## Cutover rule

**Do not change DNS, delete the old hosting account, overwrite the old site, or remove the original media until every item below is checked.** Keep the current website online while the new site is developed on a preview URL.

## Source pages captured

- [x] \`/\` — Home: hero, introduction, three pillars, homepage strategic portfolio, global hubs, contact preview, footer and newsletter prompt.
- [x] \`/about\` — Biography, published experience and leadership highlights, group pillars, brand verticals, Sangram Singh brand-ambassador attribution.
- [x] \`/ventures\` — Global reach, ONEX Development, Canada/India/UAE projects, ONEX Academy, ONEX Properties, ONEX Entertainment, ONEX Consulting, Vocatech, Seven Seas, BPTX, HOMEX, ONEX Foundation, social programmes and awards.
- [x] \`/ventures/academy\` — Academy and Vocatech content / service overview.
- [x] \`/ventures/properties\` — Properties / hospitality portfolio and Vocatech overview.
- [x] \`/contact\` — Email, placeholder phone, office locations, form fields, social labels and newsletter prompt.
- [ ] \`/blog\` — The Gazette route is linked but its public content was not retrievable in this snapshot. Obtain CMS/export or page content before migrating articles.
- [ ] \`/ventures/services\`, \`/ventures/verticals\`, \`/ventures/foundation\`, \`/ventures/projects\` — Linked routes returned fetch errors. Confirm whether these paths contain unique material beyond the long-form \`/ventures\` page.

## Structured content migration

- [x] Create \`src/data/sourceWebsiteMigration.js\` with public-site copy and data captured in this snapshot.
- [x] Update the phase-one Ventures index to use the 11 venture / portfolio entries found across the homepage and Ventures page.
- [x] Preserve published project names, project status, course descriptions, education outcomes, company services, social initiatives and awards.
- [x] Record conflicts and unverified claims instead of normalising them.
- [ ] Owner review of published business figures and claims before final display.
- [ ] Confirm Secure Investments detail; it is listed on the homepage but no dedicated description was available.
- [ ] Verify the Gazette's articles. Existing article records in the old repo were not independently checked against the live Gazette.

## Media migration — blocking dependency before domain cutover

The public page snapshot references an official portrait and local award images, but the image binaries could not be copied in this session. Keep the original site available until they are copied from the original hosting account or its backup.

Required original media paths:
- \`/images/Nitinsir.png\` — official founder portrait.
- \`/images/a6.png\` — 2011 Asia-Pacific Award.
- \`/images/a8.png\` — 2015 Creative Design Award.
- \`/images/a7.png\` — 2016 Thailand's Export Award.
- \`/images/a5.png\` — 2017 WSA MAGIC TRADE Award.

Also copy original media used by the Ventures page: ONEX Development and property/project photos; Canada, India and UAE developments; Academy / programme / instructor / team images; ONEX Properties team images; Entertainment event photographs; Consulting services images; Vocatech and AI training images; Seven Seas and hospitality-brand images; BPTX / marketplace / property images; HOMEX / vacation-home images; Foundation and social-programme images; social-preview assets, favicon, logos and brand marks.

Do not substitute random stock photos for actual ONEX projects, people, hotels or award moments. Any unavoidable replacement must be labelled illustrative.

## Accuracy / owner confirmation

- [ ] Confirm Seven Seas classification: source pages show both 4 Star and 5★.
- [ ] Review BPTX figures from the old page: sample Yield 7.44%, Net 5.98%, Return 47.85%, AED 2,000 starting amount and 8–12% estimated return. Do not display promotional return figures until the underlying project, assumptions, legal structure and compliance wording are approved.
- [ ] Replace the contact page's \`+971 XX XXX XXXX\` placeholder with a confirmed number or omit phone.
- [ ] Capture exact official LinkedIn, Instagram and Twitter destination URLs; the page extraction exposed labels only.
- [ ] Confirm the contact enquiry form and newsletter delivery providers. A static frontend alone cannot deliver submissions.
- [ ] Confirm whether published figures (20+ years, 10+ markets, 13,000+ agents, 100+ consultants, 180+ participants, 7.2M AED, etc.) remain current and approved for publication.

## Verification before cutover

- [ ] Complete all planned sections using content from \`sourceWebsiteMigration.js\`.
- [ ] Check each source section is represented or explicitly excluded with a reason.
- [ ] Replace source-site and illustrative images with locally hosted approved assets.
- [ ] Verify all navigation, internal anchors, external links and legacy route mappings.
- [ ] Test contact enquiry and newsletter integrations end-to-end.
- [ ] Test desktop and mobile from 360px; confirm no horizontal overflow.
- [ ] Keyboard accessibility and reduced-motion checks.
- [ ] Confirm title, description, canonical URL, Open Graph, favicon and structured data.
- [ ] Run \`npm run build\`; review the Vercel preview and GoDaddy static build.
- [ ] Make a fresh backup of the old website and DNS records.
- [ ] Only then point nittinka.com to the new host.
- [ ] Keep the old host / backup available during DNS propagation and a rollback window.
- [ ] Retire the old website only after the new domain, assets, forms, SEO and critical pages are verified.

## Current state

- Domain: nittinka.com is the intended final domain.
- Old site: must remain live; not deleted.
- New design: Phase 1 Cover + Ventures is in a draft PR for approval.
- Full source content: captured in \`src/data/sourceWebsiteMigration.js\`.
- Local image binaries, Gazette articles and private form data: not yet migrated.
