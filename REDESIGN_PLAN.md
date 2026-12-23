# The Legacy Edition — redesign plan

Status: Phase 1 preview (Cover + Ventures). The remaining chapters are intentionally not rendered yet, pending approval.

## Existing codebase inventory

### Stack and delivery
- React 19 + Vite 8; JavaScript / JSX.
- Framer Motion 15 for motion.
- Lucide React for icons.
- Custom CSS; no CSS framework.
- No React Router. The current site is a single page with section-anchor navigation.
- Static Vite build for GoDaddy cPanel; `public/.htaccess` supplies the fallback and headers.
- Existing SEO metadata is in `index.html`: title, description, author, Open Graph title/description/url/image, favicon and font/image preconnects.

### Currently rendered application
`src/App.jsx` renders `src/components/ExecutiveSite.jsx`, which contains:
1. Home / Hero.
2. Profile.
3. ONEX Group / three business pillars.
4. Ventures index.
5. Global presence.
6. Real-estate projects.
7. Education.
8. Hospitality.
9. Social impact / ONEX Foundation.
10. Recognition / awards.
11. Contact.
It also includes a masthead-style header and footer.

### Additional legacy modules (not currently used by App.jsx)
- `src/components/Sections.jsx`: About, Ventures, Global Presence, Real Estate, Education, Hospitality, Innovation, Foundation, Awards, Insights and Gallery.
- Separate component files: Hero, Navbar, Contact, Footer, SectionHeading.
- Empty placeholder component files: About, Achievements, Businesses, Gallery and Media.
- These files are retained; the phase-one preview does not delete source content.

### Content held in `src/data/portfolioData.js`
- Profile: Dr. Nittin K.A.; Visionary Entrepreneur / Cofounder & CEO; “Building Global Legacies.”; contact email; Dubai headquarters; official portrait URL; 10+ markets; 20+ years.
- Three pillars: Real Estate, Education, Hospitality.
- 10 ventures: ONEX Development, ONEX Properties, ONEX Academy, Vocatech, Seven Seas, BPTX, ONEX Foundation, ONEX Entertainment, ONEX Consulting and HOMEX.
- Projects: 14 Canada entries, 4 India projects and 2 UAE projects.
- Education: 4 named programmes.
- Hospitality: 8 brands.
- Global hubs: Dubai, Toronto and Delhi/NCR.
- Social impact: 8 initiatives.
- Awards: 4 dated entries (2011, 2015, 2016, 2017).
- Gazette: 12 article records.
- Gallery: 6 image records.

### Existing image inventory
- Official portrait reference: `https://www.nittinka.com/images/Nitinsir.png`.
- 33 existing Unsplash image URLs in the portfolio data, used for ventures, projects, education, hospitality, social-impact and gallery illustration.
- Local asset `src/assets/hero.png` exists but is not referenced by the current rendered page.
- Starter SVG assets remain in `src/assets/react.svg`, `src/assets/vite.svg`; `public/icons.svg` and `public/favicon.svg` are also present.
- The Unsplash photographs are illustrative assets, not verified ONEX property, office, event or award photographs. The new preview labels these venture images as illustrative pending approved brand media.

### Existing links and anchors
- Official external pages: `https://www.nittinka.com/`, `/about`, `/ventures`, `/blog`.
- Contact: `mailto:contact@drnittin.com`.
- Existing section anchors/data targets include `#home`, `#about`, `#profile`, `#group`, `#ventures`, `#global`, `#projects`, `#real-estate`, `#education`, `#hospitality`, `#innovation`, `#impact`, `#foundation`, `#awards`, `#recognition`, `#insights`, `#gallery` and `#contact`.
- These are same-page anchors, not separate router paths. The existing data and legacy components are retained so remaining destinations can be restored during later phases.

## New page structure — The Legacy Edition

| Chapter | Planned treatment | Content basis / constraints |
|---|---|---|
| 01 — Cover | Magazine-cover composition; large name, official portrait overlapping type, cover line and chapter index. | Uses the existing name, role, tagline and official portrait URL. |
| 02 — The Profile | Two-column feature story with drop cap and one pull quote. | Existing biography, role, founding-in-Canada statement, markets and three pillars. TODO: confirm an attributable personal quote before using one; no direct personal quote is stored in the current project data. |
| 03 — Ventures | Numbered editorial index; hover/focus reveals image on desktop; tap expands on mobile. No card grid. | Uses the 10 existing venture names, categories, descriptions, image URLs and targets. The current images are clearly labelled illustrative. |
| 04 — Global Footprint | Dark ink spread with interactive map and adjacent location list. | Uses Dubai, Toronto and Delhi/NCR hub records plus the existing 10+ markets statement. TODO: confirm map coordinates and distinguish hubs from wider markets before plotting. |
| 05 — Journey | Horizontal milestone timeline; vertical on mobile. | Existing dated award records from 2011, 2015, 2016 and 2017. TODO: founding year and any additional career milestones; do not infer dates. |
| 06 — Vision | Full-width typographic spread, one idea per screen. | Existing “Building Global Legacies” tagline, stated pillars and published business principles. No invented personal manifesto or quote. |
| 07 — In Focus | Asymmetric photo essay with captions. | Existing six gallery records. TODO: replace illustrative stock imagery with approved photographs of the founder, ventures, projects, awards and events. |
| 08 — Contact | Formal letter-style “Write to Dr. Nittin” and minimal footer. | Existing contact@drnittin.com and Dubai headquarters. The current contact interaction is mailto-based, not a server-backed form. |

## Phase 1 implementation scope
- New masthead with full-screen Contents overlay.
- Thin reading-progress line.
- New magazine Cover section.
- New numbered Ventures index with desktop hover/focus preview and mobile tap expansion.
- Keep the current React, Vite, Framer Motion, Lucide, SEO and GoDaddy setup.
- Keep existing data and legacy section files untouched.
- Do not implement chapters 02 and 04–08 until the Cover + Ventures direction is approved.

## Phase-two quality checks
- Verify all content and existing anchor destinations when remaining sections are restored.
- Check keyboard operation, mobile layout from 360px, reduced-motion preferences and page overflow.
- Replace illustrative media with approved originals.
- Run the production build and check the GoDaddy static output.


## 2026-12-23 source-site migration update
A deeper public-site inspection covered Home, About, Ventures, Ventures Academy, Properties and Contact. The full content snapshot includes ONEX Properties, Academy programmes and outcomes, Vocatech / Braincruise, ONEX Entertainment and Consulting, BPTX, HOMEX, ONEX Foundation, social programmes and award captions. It is stored in `src/data/sourceWebsiteMigration.js`.

The phase-one Ventures index now contains the 11 venture and portfolio names found across the homepage and Ventures page. Remaining chapters are not rendered yet. The Gazette and several linked subroutes could not be fetched and remain TODOs. Original portrait / award / project image binaries also need to be copied locally before domain cutover. The old site must remain online until then.
