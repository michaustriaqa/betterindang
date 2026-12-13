# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html):

- **MAJOR** — breaking changes to the content schema, routing, or public API
- **MINOR** — new pages, sections, or significant features added
- **PATCH** — bug fixes, content updates, styling tweaks, dependency updates

The displayed version in the footer (`src/components/layout/Footer.tsx`) must be kept in sync with the latest entry here.

## [0.20.0] - 2026-12-13

### Added

- Cookie banner with **Allow all**, **Reject** and **Allow selected**, in English and Filipino. The choice is kept for a year and can be changed from "Cookie settings" in the footer.
- Cookie Policy page (`/cookies`), linked from the banner, footer and sitemap.

### Changed

- Google Analytics loads only if the visitor allows it. Refusing or withdrawing permission stops it and deletes its cookies. Visit counts will be lower than before.
- The map in `WeatherMapSection` (not used on any page now) loads only when the visitor presses "Show map", because OpenStreetMap sets a cookie.
- The About page explains that visitor statistics are optional.

### Removed

- Unused connections to Google Fonts. The fonts are served from this site.

## [0.19.4] - 2026-12-13

### Added

- `wrangler.jsonc` and the `wrangler` dev dependency, to host the site on Cloudflare Workers static assets instead of AWS Amplify. Unknown paths fall back to `index.html`, so deep links keep working.
- Cloudflare setup and domain steps in `docs/DEPLOYMENT-GUIDE.md`.

### Changed

- The daily visitor count refresh now calls a Cloudflare deploy hook. It needs the `CLOUDFLARE_DEPLOY_HOOK` repository secret, which replaces `AMPLIFY_BUILD_HOOK`.
- CI builds on Node 22, which `wrangler` requires.

### Fixed

- Canonical and social sharing addresses: every page now gives its own address instead of the home page's. A trailing slash or an invalid `VITE_WEBSITE_URL` no longer produces broken addresses.
- Addresses that do not exist (unknown pages, documents and categories) are marked `noindex`, so search engines leave them out. Cloudflare answers them with status 200, not 404.

### Removed

- `terraform/` (an S3 website setup) and its section in `docs/DEPLOYMENT-GUIDE.md`, as part of moving off AWS.

## [0.19.3] - 2026-12-13

### Security

- Updated locked package versions to clear every critical and high `npm audit` finding. `package.json` ranges are unchanged. Four lower ones remain, because their fixes need breaking changes to the translation and typography packages.

## [0.19.2] - 2026-11-29

### Added

- `docs/SESSION-CONTEXT.md`: current state, decisions and next steps for the redesign.

### Changed

- `docs/handoff-services/` is ignored by git and Prettier.

## [0.19.1] - 2026-11-29

### Fixed

- MDRRMO emergency numbers: 0952-652-9265, 0969-518-7504 and (046) 433-9220, from the MDRRMO post of 5 November 2026. 0961-992-1998 is removed because that post does not list it. The second mobile is a new entry in the top bar, Home and Contact; the office directory lists all three.
- Municipal Hall telephone area code in the municipality profile: (046), not (213).

### Removed

- The placeholder-looking 0928-123-4567 from the PhilHealth YAKAP page and guide.

## [0.19.0] - 2026-11-29

### Added

- Municipal profile (`/explore/profile`) and Directory (`/explore/directory`) pages, and a section menu shared by all five Explore pages. Copy lives in `content/explore/`.
- Explore section on Home in English and Filipino, with a separate layout below 640px.
- Tests for the place filters, counts, phone links and barangay figures.

### Changed

- Explore, Tourism and History are redesigned. They and the two new pages are English only for now. Choosing a category on Tourism updates the address without a scroll jump, and an unknown category goes to `/tourism`.
- "Municipal Profile" in the menu opens `/explore/profile`; `/statistics` stays under Government.
- Links to `#anchors` now scroll to and focus their target.

### Removed

- Home: the Stats and Tourism sections (and the unused History section).
- Tourism: tag filter, sort, category pages' own headers, listing photos, descriptions, tags and Facebook links, the @TourismIndang and Yndan links, named spring resorts, and the Pantihan Falls entry (its barangay is not on the list of 36).
- History: stat cards, scroll animation and Filipino timeline.

### Not published until confirmed

- Income class (1st or 3rd), school enrolment figures, health facility hours and utility contacts.

## [0.18.0] - 2026-11-29

### Removed

- News & Announcements (`/announcements`) and Events Calendar (`/calendar`) are offline: their routes, the Home "Latest" section and every menu, hub, footer, 404, About and sitemap link are gone, so both addresses show the 404 page. The empty `/government/news` category is disabled too. Pages, components and data files are kept in the repository.

## [0.17.0] - 2026-11-29

### Added

- `npm run draft-update`: a local tool that drafts a website entry and Facebook caption (English and Filipino) from one pasted post, using the Gemini API. It skips posts residents do not need, checks quotes, numbers and dates against the source, and never publishes or marks anything urgent. Guide in `docs/DRAFTING-UPDATES.md`.
- `npm test`, covering the drafting tool.

## [0.16.0] - 2026-11-29

### Added

- About the Portal page (`/about`): what BetterIndang is, that it is not an official government website, where information comes from, free and open source (CC0, GitHub, Local Government Website Starter Kit credit), how to help, and a privacy note that discloses Google Analytics. English and Filipino.
- Accessibility page (`/accessibility`): the WCAG 2.1 AA aim without claiming conformance, what is in place, known limitations (no formal audit, contrast not checked page by page, YAKAP guide not tested with screen readers, wide tables, partial Filipino translation) and how to report a problem. English and Filipino.
- Shared `InfoPage` layout (header, contents list, reading card) used by both pages; both appear on the sitemap page and in `sitemap.xml`.
- "Skip to main content" link and a `#main-content` target.

### Changed

- The page `lang` attribute now follows the selected language (`en` or `fil`) instead of staying `en`.
- Visible keyboard focus outline everywhere, and a focus ring on the pill-shaped search fields (Home, Services, News, 404), which previously showed no focus at all.
- Scroll-reveal and other transitions are switched off when the device is set to reduce motion.

### Fixed

- Footer links to About the Portal and Accessibility no longer lead to the 404 page.

## [0.15.3] - 2026-11-29

### Changed

- Sitemap page rebuilt around the current menu (Services with YAKAP, Government, Explore Indang, News & events, Contact) and bilingual through the translation files. It no longer lists pages that do not exist (`/about`, `/accessibility`, the old transparency documents page, a `/#contact` anchor) or the obsolete service category names.
- 404 page restyled in the Civic Clear look and made bilingual: large gold 404, plain-language message, service search, Home and Back buttons, and six useful destinations. It replaces the "Details coming soon" wording.
- Unknown one- and two-segment URLs (for example `/about`) now show the 404 page instead of a "No document specified" error banner.
- `sitemap.xml` now includes `/announcements`, `/calendar`, `/contact` and `/tourism/history`, and leaves out government categories that have no content and render blank.

## [0.15.2] - 2026-11-28

### Changed

- Legislative page (`/legislative`, `/government/legislative`) restyled in the Civic Clear look with breadcrumbs, quick facts (8 councilors, 36 barangays) and an action list.
- The three "Ordinances / Resolutions / Committee Reports" cards all led to an empty "details coming soon" page, so they are replaced by working links: councilors and committees, the Local Government Code (RA 7160) on LawPhil, an FOI request, and announcements. A notice states that ordinances and resolutions are not published on this portal yet and how to request copies.

### Removed

- The "Official Gazette - Local Legislation" link, which does not publish local ordinances.

## [0.15.1] - 2026-11-28

### Added

- Indang Health Center Facebook page link on the YAKAP page contact card and in its guide.

### Removed

- Dead `health@indang.gov.ph` email from the YAKAP page and its guide. The Indang Rural Health Unit has no email address; the mobile hotline 0977-766-6707 (already listed, with a tap-to-call link) is the contact to use.

## [0.15.0] - 2026-11-28

### Added

- `/explore`: Explore Indang hub (`src/components/explore/ExploreHub.tsx`) with the six tourism categories and live place counts, three featured places with photos, and a "Know Indang" group (history, municipal profile and data, events calendar, news and announcements). Linked from the Explore Indang menu, the mobile tab bar, the sitemap page and `sitemap.xml`.

### Changed

- The Explore Indang menu item and the mobile Explore tab now open `/explore` instead of going straight to `/tourism`; `/tourism` and its category pages are unchanged and reachable from the hub.

## [0.14.1] - 2026-11-28

### Fixed

- `/government/transparency-documents` rendered a blank page because no content exists for it, yet the Transparency page, footer menu and sitemap all linked to it. It now redirects to `/transparency`, and those links point there directly.
- Transparency page rewritten to point to where documents actually live (DILG Full Disclosure Policy portal, PhilGEPS, FOI, BLGF, COA, DBM, Open Data PH, plus this portal's statistics and announcements) instead of six cards that all led to the empty page. Removed the claim that Indang is committed to full disclosure; the banner now states what the policy requires and that this portal does not host Indang's own document library yet.
- Government hub description for Budget & transparency no longer promises documents the portal does not host.

## [0.14.0] - 2026-11-28

### Changed

- Document pages (service and government markdown guides) restyled in the Civic Clear look: a light header with category chip, title, lead paragraph and reading time; a "On this page" contents list (sticky on desktop, collapsible on phones) with the current section highlighted; the guide in a rounded card with a comfortable reading width; gold bullets, soft callouts for tips and notes, rounded tables and code blocks; and a "Back to category" button. Typography themes now use the ink, gold and line tokens.
- Markdown loader now returns the lead paragraph and a body without the title and lead. The previous description regex only matched files ending in a blank line, so most pages had no description for the page header or SEO.
- Task-list checklist items no longer use flex layout, which pushed the page wider than the screen on phones when an item ended in long bold text.

### Added

- Friendly "This page is still being written" state for markdown files with no content (currently `rent-stalls-in-public-markets`).

### Removed

- Debug `console.log` calls in the markdown list renderer.

## [0.13.1] - 2026-11-27

### Changed

- Visit counter is now a build-time snapshot instead of a serverless function, because the site is hosted on AWS Amplify, which does not run `api/` functions. `scripts/fetch-visitors.js` (run first by `npm run build`) reads the GA4 Data API and writes `public/visitors.json`; the footer reads that file. It never fails the build: without credentials or on an API error the counter is simply hidden.
- Setup instructions in `docs/DEPLOYMENT-GUIDE.md` and `env.example` rewritten for build-time variables and Amplify.

### Added

- `.github/workflows/refresh-visitors.yml`: daily call to an Amplify incoming webhook so the figure refreshes; inert until the `AMPLIFY_BUILD_HOOK` secret is set.

### Removed

- `api/visitors.ts` and the `/api/*` exclusion added to `vercel.json` in 0.13.0.

## [0.13.0] - 2026-11-27

### Added

- Public visit counter in the footer (all-time visits and last 30 days) fed by the existing Google Analytics 4 property, so historical data is preserved. New serverless function `api/visitors.ts` calls the GA4 Data API with a service account and caches for 24 hours; `src/components/ui/VisitorCount.tsx` renders it and hides itself when the endpoint is missing or fails.
- Setup steps in `docs/DEPLOYMENT-GUIDE.md`; `GA_PROPERTY_ID` and `GA_SERVICE_ACCOUNT_JSON` in `env.example`.

### Changed

- `vercel.json` SPA rewrite now excludes `/api/*` so serverless functions are reachable.

## [0.12.0] - 2026-11-25

### Changed

- `/government` is now a merged hub (`src/components/government/GovernmentHub.tsx`) in three groups: People & offices (local officials, office directory, Municipal Council), Money & accountability (budget & transparency, data & statistics) and Stay informed (news & announcements, events calendar, contact), plus a row of national resources (FOI, PhilGEPS, COA, DILG). It replaces the flat grid of seven categories, most of which had no content behind them.

### Removed

- Unused `GovernmentActivitySection` component.

### Known issue

- `/government/transparency-documents` (linked from the Transparency page and the footer) has no content and renders blank. Not linked from the new hub.

## [0.11.0] - 2026-11-25

### Added

- Mobile bottom tab bar (`src/components/layout/BottomTabBar.tsx`) for screens below `lg`: Home, Services, Government, Explore and Contact, with the active section highlighted in gold. Section matching covers related routes (for example Transparency and News under Government; Calendar and Statistics under Explore). Hidden on desktop.
- `viewport-fit=cover` in `index.html` so the bar clears the iOS home indicator.
- `navbar.tabExplore` and `navbar.mobileNav` strings (EN/FIL).

### Changed

- The page keeps bottom padding on mobile so the footer is not covered, and the scroll-to-top button sits above the bar.

### Fixed

- Events Calendar no longer makes the whole page scroll sideways on phones; only the month grid scrolls.

## [0.10.0] - 2026-11-25

### Changed

- `/services` index is now grouped by intent (Health & welfare, Business & livelihood, Home & community, Safety & emergencies) with a "Jump to" rail showing counts, a featured PhilHealth YAKAP strip, a "Need help now?" MDRRMO call card, a search field, and a "Can't find what you need?" contact strip. Group definitions are shared with the Home page via `src/data/serviceGroups.ts`.

### Added

- `src/components/services/ServicesHub.tsx`.

## [0.9.0] - 2026-11-25

### Changed

- **Visual restyle ("Civic Clear")** — softer, rounder, and calmer across the portal. New tokens in `src/index.css`: `ink` (dark navy), `sun` (gold), `ground` (page background), `line` (hairline borders). Cards are `rounded-3xl`, buttons and chips are pills, headings are `font-bold tracking-tight`.
- **Top bars and navbar** — emergency hotlines and the info bar are dark navy with a gold label (was red). Nav items and the EN/FIL switch are pills; dropdowns are rounded panels.
- **Footer** — dark navy with a rounded top, gold column headings, and pill buttons.
- **Home hero** — light, with a large question headline, a pill search field, common-request chips, and an emergency card with hotlines and Municipal Hall hours. The YAKAP promo carousel is replaced by a single featured-service card.
- **Page headers** — Transparency, Legislative, Statistics, Sangguniang Bayan and Tourism pages use a light header instead of the navy band with a dot pattern. Tourism category badges were recolored for the light header.
- **Transparency** document cards share one color instead of six.
- Home sections (stats, tourism, leadership) use white cards on the page background.
- Branding skill updated with the new tokens and the retired navy band.

## [0.8.0] - 2026-11-25

### Added

- **News & Announcements page** (`/announcements`) — advisories and updates from Indang offices (LGU, MDRRMO, Police, RHU, Water District), each with its source, posted date, and a link to the original Facebook post. Filters by source and type, search, an urgent strip that shows for 24 hours, and a warning on items older than 7 days. Content lives in `content/updates/announcements.yaml`; entries without a working link to the original are never shown.
- **Events Calendar page** (`/calendar`) — month and list views, source filters, and an "Add to my calendar (.ics)" download. Content lives in `content/updates/events.yaml`.
- **Contact page** (`/contact`) — Municipal Hall address, phone, email, office hours, hotlines, and a link to the official LGU Facebook page.
- **Add by email pop-up** (`AddViaEmail`) — "Add an event" and "Add an announcement" open a dialog (staff of an office or resident); "Send an email" opens a pre-filled template in English or Filipino. Recipient is `VITE_SUBMISSIONS_EMAIL` (see `env.example`).
- Service groups (`src/data/serviceGroups.ts`): health & welfare, business & livelihood, home & community, safety & emergencies.

### Changed

- **Navigation restructured from six menus to four** — Services (ordered by group), Government (now includes Budget & Transparency, Data & Statistics, and News & Announcements), Explore Indang (Tourism, History, Municipal Profile, Events Calendar), and Contact. The separate Transparency and Statistics menus are gone; their pages are unchanged and reachable under Government.
- **Home page reorganized into five blocks** — find, browse services by group, featured service and latest announcements, Explore Indang, and leadership. The hero now asks "What do you need from the municipality?". The old History, weather/map, government-activity and contact strips are no longer on Home.
- Navbar hotlines moved to `src/data/hotlines.ts` so the Contact page shares them.

### Removed

- The footer's "Official Indang Website" link, which pointed to `indang.gov.ph` (not reachable). The LGU Facebook link remains.

## [0.7.5] - 2026-11-24

### Changed

- **New logo** — replaced the previous emblem with the new Indang map emblem (Katipunan sun, ancestral house, coffee, dragon fruit). The new artwork has no wordmark, so "BetterIndang.org" is now rendered as live text beside it in the navbar and footer. In the footer the emblem sits on a white tile for contrast on the dark background.
- **Favicons** — added `favicon.png`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, and `apple-touch-icon.png` from the new emblem (previously referenced by `SEO.tsx` but missing).

### Removed

- Old `logo.svg`, `logo-clear.svg`, and `favicon.svg` from `public/icons/`.

## [0.7.4] - 2026-06-17

### Changed

- **Category hero** — description text and count badge are now pure white across all categories, replacing the per-category accent tint colors.

## [0.7.3] - 2026-06-17

### Changed

- **Filter dropdown — Clear behavior** — tapping Clear now immediately removes all applied filters from the listing (sets both draft and committed selection to empty) without requiring an Apply click. Dropdown stays open so new tags can be selected.

## [0.7.2] - 2026-06-17

### Changed

- **Filter dropdown — deferred apply** — checkboxes now update a draft/pending selection only; the active filter does not change until **Apply** is clicked. Closing the dropdown without applying discards the draft.
- **Clear button** — resets the draft selection without closing the dropdown; restyled as a proper secondary button (white bg, visible border, dark text) rather than a muted ghost.

## [0.7.1] - 2026-06-17

### Changed

- **Filter dropdown** — tag list is now scrollable (`max-h-[360px] overflow-y-auto`) for categories with many tags. Added a pinned footer with **Clear** (resets selection) and **Apply** (confirms and closes the dropdown) CTAs.

## [0.7.0] - 2026-06-17

### Changed

- **`/tourism/:category` filter bar** — replaced tag chip row and sort select with two dropdown controls styled as a joined pill group: **Filters** (multi-select checklist with count badge, click-outside to close) and **Sort** ("Alphabetically (A–Z)" / "Alphabetically (Z–A)"). Matches the Filters | Sort button group layout pattern.
- Removed "Photos first" sort option — two clean alphabetical options only.

## [0.6.9] - 2026-06-17

### Changed

- **`/tourism/:category` header** — replaced flat white header with a full-width blue hero band (matching site pattern). Each category shows its own color accent, a one-line description, and the establishment count.
- **Establishment card pill** — removed redundant category label pill; each card now shows its most specific tag (first tag from the `tags` array) instead.
- **Tag filter chips** — added a horizontal scrollable row of clickable tag chips below the search bar. Chips are derived from the actual `tags` data per category. Multiple tags can be selected simultaneously (AND logic); a "Clear" button appears when tags are active.
- **Sort control** — added a sort dropdown next to the search input with three options: A → Z (default), Z → A, Photos first (establishments with images surface before placeholders, then A–Z within each group).

## [0.6.8] - 2026-06-17

### Fixed

- **`/tourism` category grid** — removed "Coming soon" dim logic; all categories are now fully clickable regardless of listing count.
- **`/tourism` → `/tourism/history`** — added a footer link inside the Browse by Category section so the history timeline page is reachable from the tourism index again (was orphaned after the amber tile was removed).

## [0.6.7] - 2026-06-17

### Changed

- **`/tourism` Browse by Category** — removed the Tiles/Cards toggle; settled on Cards view only (sorted by count desc, sparse categories dimmed). Removed unused `CAT_TILES` constant and `LayoutGrid`/`List` icon imports.

## [0.6.6] - 2026-06-17

### Changed

- **`/tourism` Browse by Category** — removed the orphaned "History & Culture" amber tile from the category grid (it mixed a content page into a listings grid).
- Added a **Tiles / Cards view toggle** to the Browse by Category section:
  - **Tiles** (default): gradient color tiles sorted by listing count descending — all categories shown, visually rich.
  - **Cards**: white card list sorted by listing count descending; categories with fewer than 3 listings are dimmed and non-interactive with a "Coming soon" label (currently: Cafés & Dining = 2, Adventure & Eco = 1).

## [0.6.5] - 2026-06-17

### Changed

- **`/tourism`** — removed the Heritage Landmarks section (4 landmark cards). Those sites are already reachable via the Heritage category tile (`/tourism/heritage`) and the History & Culture tile (`/tourism/history`), making the inline section redundant. Also dropped `Church`, `BookOpen`, and `ArrowRight` icon imports that were only used by that section.

## [0.6.4] - 2026-06-17

### Changed

- **`/tourism`** — removed the redundant "What Makes Indang Unique" / Culture & Identity summary cards section. All five points (Historical Identity, Heritage & Architecture, Culture & Weaving, Local Produce, Natural Springs) are now covered in full detail by the four dedicated sections below the category grid (Heritage Landmarks, Culture & Traditions, Signature Products, Rivers & Springs). Also removed unused `CULTURE_HIGHLIGHTS` constant, `translatedHighlights` derivation, two scroll-reveal refs, and the `Star`/`Tent` icon imports.

## [0.6.3] - 2026-06-17

### Changed

- **`/tourism/history`** — stripped to timeline + stat cards only (hero, 7-event animated timeline, four key date cards). Removed Heritage Sites, Culture, Agriculture, and Springs sections.
- **`/tourism`** — added four new content sections below the category grid: Historical Landmarks, Culture & Traditions (weaving + Irok Festival), Signature Products, and Rivers & Springs. All sections are fully bilingual (EN/FIL).

## [0.6.2] - 2026-06-17

### Fixed

- Corrected historical name of the agricultural school: "Indang Agricultural School" → **Don Severino Agricultural College** (est. 1906), which was later renamed Cavite State University. Updated in `en/common.json`, `fil/common.json`, and `Indang-culture.md` bibliography.

## [0.6.1] - 2026-06-17

### Added

- **`/tourism/history`** — dedicated History of Indang page covering: full 7-event timeline, key stat cards (1655, 1897, 1906, 299m elevation), heritage landmarks (Bonifacio Shrine, St. Gregory Parish, Community Museum), culture & traditions (weaving, Irok Festival), signature agricultural products, and natural springs & rivers. Route declared before `/tourism/:category` so it takes precedence.
- History & Culture tile added to the Tourism index category grid, linking to `/tourism/history`.

### Changed

- Home `HistorySection` "Full history" link updated from `/statistics` to `/tourism/history`.

## [0.6.0] - 2026-06-17

### Changed

- **Home page layout** — reordered sections for a shorter, more intentional scroll: Hero → Stats → Featured Carousel → Services → Tourism → Plan Your Visit → Government → History → Leadership → Contact.
- **Featured Carousel** (`YakapPromoBanner`) — replaced the single YAKAP promo banner with a 2-slide auto-rotating carousel (6 s interval, pauses on hover). Slide 1: PhilHealth YAKAP; Slide 2: Discover Indang / Tourism. Includes prev/next chevrons and dot indicators.
- **TourismSection** — replaced the 4 detail highlight cards with a clean 2×3 category tile grid (icon + label + count badge per category). Less text, more visual, directly navigates to each category.
- **HistorySection** — reduced from 7 timeline events to 3 key milestones (Precolonial, Revolution, Present). Event text truncated to ~110 chars. Added "Full history →" link pointing to `/statistics`.
- **WeatherMapSection** → **"Plan Your Visit"** — reframed with driving times from Manila (1 hr 15 min), Tagaytay (25 min), and Cavite City (30 min) alongside the live weather widget. Added "Open in Google Maps" link.
- **StatsSection** — moved from position 4 to position 2 (directly below Hero) so visitors get at-a-glance municipality facts before any other content.

## [0.5.9] - 2026-06-17

### Changed

- **Route lazy loading** — all page components in `App.tsx` converted to `React.lazy()` with a `<Suspense>` fallback. Initial JS bundle reduced from 404 KB → 281 KB gzipped (~30%).
- **Self-hosted fonts** — removed all three Google Fonts external requests (Figtree, Inter, Roboto Mono). Replaced with `@fontsource-variable/figtree`, `@fontsource-variable/inter`, and `@fontsource/roboto-mono`, served from the same domain with `font-display: swap`. Latin + Latin-ext subsets only — eliminates the Cyrillic/Greek/Vietnamese font files that were previously bundled unnecessarily.
- **WebP images** — converted `CvSU.jpg` (1.1 MB → 834 KB) and `st-gregory-parish.jpg` (364 KB → 262 KB) to WebP. Updated references in `establishments.json`.

## [0.5.8] - 2026-06-17

### Added

- Google Analytics (gtag.js, ID: G-F86W87CQ3V) added to `index.html`.
- Website Carbon badge repositioned to below the "Contribute at GitHub" button in the footer (was in the bottom bar).

## [0.5.7] - 2026-06-17

### Added

- Website Carbon badge (`wcb-d` dark theme) in the footer bottom bar, showing the site's carbon rating. Script loaded dynamically via `useEffect` to avoid blocking render.

## [0.5.6] - 2026-06-17

### Added

- `scripts/generate-sitemap.js` — build-time script that reads `services.yaml`, `government.yaml`, and `content/tourism/establishments.json` to emit `public/sitemap.xml` with 69 URLs, correct priorities, and `lastmod` dates. Runs automatically at the end of `npm run build`; also available standalone via `npm run generate-sitemap`.
- `sitemap.xml` is now served at `https://betterindang.org/sitemap.xml` and ready for submission in Google Search Console.

## [0.5.5] - 2026-06-17

### Fixed

- Tourism page canonical URLs and `og:url` now point to the correct page path instead of always resolving to the site root — both the index (`/tourism`) and category views (`/tourism/:category`) pass their own URL to the `<SEO>` component.
- Category page SEO description is now bilingual: Filipino users get a Tagalog description instead of the previous hardcoded English string.
- `<meta name="language">` and `og:locale` in the shared `SEO` component are now driven by the active language rather than being hardcoded to `"English"` / `"en_US"`.
- Tourism index view is now wrapped in `<main>` to match the category view (accessibility + crawlability consistency).

### Added

- `SEO` component now accepts `lang` (drives `language` meta and `og:locale`) and `structuredData` (renders a `<script type="application/ld+json">` block) props.
- Tourism index emits `WebPage` + `BreadcrumbList` JSON-LD schema.
- Tourism category pages emit an `ItemList` of `LocalBusiness`/`TouristAttraction`/`Resort`/`FoodEstablishment`/`EventVenue` entries plus a `BreadcrumbList` — enabling Google rich results for individual establishments.

## [0.5.4] - 2026-06-13

### Changed

- Modernized Tailwind utility classes on the Yakap page to their canonical v4 forms (`max-h-[480px]` → `max-h-120`, `max-h-[400px]` → `max-h-100`, `min-h-[250px]` → `min-h-62.5`, `-left-[13px]` → `-left-3.25`, `bg-gradient-to-r` → `bg-linear-to-r`, `break-words` → `wrap-break-word`). Output is identical; clears the remaining canonical-class lint suggestions.

## [0.5.3] - 2026-06-13

### Fixed

- Added explicit `type="button"` to all 23 interactive buttons on the PhilHealth YAKAP page so they cannot accidentally submit a form (clears the corresponding code-scanning hints).

### Changed

- Removed duplicate and dead Tailwind classes on the Yakap page: a doubled `font-bold`, and three section headings that carried both `text-gray-900`/`dark:text-white` and an accent color (the accent color now applies cleanly).

## [0.5.2] - 2026-06-13

### Security

- Resolved CodeQL "externally-controlled format string" alert in `src/lib/markdownLoader.ts`: the user-controlled document slug is no longer interpolated into the `console.error` format string — it is passed as a separate argument with `%s` placeholders.
- Added a minimal `permissions: { contents: read }` block to the CI workflow (`.github/workflows/ci.yml`), resolving the CodeQL "workflow does not contain permissions" alert.
- Ran `npm audit fix` to patch 9 dependency vulnerabilities (5 high, 4 moderate) flagged by Dependabot — across `vite`, `react-router-dom`, `yaml`, `postcss`, `flatted`, `picomatch`, and `i18next-http-backend`. All are semver-compatible patch updates; `npm audit` now reports 0 vulnerabilities and the build still passes.

### Fixed

- Corrected an invalid `setup-node` input in CI (`node-size` → `node-version`) so the workflow actually pins Node 20.

## [0.5.1] - 2026-06-13

### Fixed

- Added an accessible name (`aria-label`) to the medicine-category filter `<select>` on the PhilHealth YAKAP page, resolving a "select element must have an accessible name" accessibility error.

### Docs

- Added a project governance rule in `CLAUDE.md`: `CHANGELOG.md` must be updated before every push (and every PR) so no undocumented or unmonitored changes reach the remote.

## [0.5.0] - 2026-06-12

### Added

- Universal scroll-reveal animation: page heroes and content sections now fade/slide in on scroll across the whole site (matching the homepage). New reusable `Reveal` component (`src/components/ui/Reveal.tsx`); the shared `Section` primitive now reveals automatically (opt out with `reveal={false}`). Applied to Statistics, Transparency, Legislative, Executive Directory, Sangguniang Bayan, Sitemap, NotFound, and all `Section`-based pages (Services, Government, Document, Yakap).
- `branding-consistency` skill expanded with rules for icons (lucide-react only), no emojis, and the scroll-reveal pattern.

### Changed

- Extracted the Yakap page's inline data (`LAB_TESTS`, `MEDICINE_DATABASE`, `MEDICINE_CATEGORIES`) into YAML under `src/data/yakap/`, loaded via `?raw` + `js-yaml`. `YakapInteractive.tsx` shrank from ~2760 to ~2190 lines.
- Replaced every emoji in the UI with lucide-react icons (Tourism highlights, Yakap tabs/cards/sections, Yakap promo banner, markdown task-list checks) and stripped emojis from locale strings, the data README, and the OG image template. The codebase is now emoji-free.

### Tooling

- `.gitignore` now tracks `.claude/skills/` (shared project skills) while keeping the rest of `.claude` local.

### Docs

- Moved the changelog out of `SECURITY.md` into this file (`CHANGELOG.md`) as the single canonical history; `SECURITY.md` is now the security policy only. Updated the `CLAUDE.md` versioning rule to point here.

## [0.4.4] - 2026-06-12

### Removed

- Removed the redundant "Back to Services" button at the bottom of the Yakap page (`/services/health-services/access-free-check-ups-labs-and-medicines-through-philhealth-yakap`); dropped the now-unused `react-router-dom` `Link` import.

### Added

- Project skill `branding-consistency` (`.claude/skills/branding-consistency/SKILL.md`) documenting the color tokens, hero-band blue (`#003087`), typography, logo variants, naming/voice, and shared UI primitives for consistent BetterIndang UI work.

## [0.4.3] - 2026-06-12

### Fixed

- Resolved build-breaking merge artifacts: malformed `RESOURCE_LINKS` object in `Footer.tsx`, and interleaved hardcoded/YAML JSX in `Statistics.tsx` that referenced deleted constants (`STATS`, `CMCI_PILLARS`, `RESOURCES`). `Statistics.tsx` rebuilt on the clean YAML-driven backbone with working bilingual (`isFil`) page chrome.

### Changed

- Consolidated to a single i18n setup. All components now access translations through the project `useTranslation` hook (`src/hooks/useTranslation.ts`) instead of importing `react-i18next` directly; the hook now accepts an optional namespace argument.
- Synced the app version to `0.4.3` across `package.json`, `Footer.tsx`, and the locale `copyright` strings (previously out of sync: `0.2.0` / `0.4.2`).
- Moved contributor guide docs into `/docs/` (`CONTENT-GUIDE`, `CONTENT-MANAGEMENT`, `DEPLOYMENT-GUIDE`, `INSPIRATION`, `STARTER-KIT-README`, `STARTER-KIT-SUMMARY`); updated README links.
- Updated `CLAUDE.md` routing and i18n sections to match the current app.
- Added `footer.officialWebsite` translation key (`en` + `fil`).

### Removed

- Dead/duplicate code: the unused `src/i18n/` directory (a second, competing i18n setup), `src/components/I18nTest.tsx`, `src/components/LanguageSwitcher.tsx`, `src/components/ui/ThemeSelector.tsx`, and `src/assets/react.svg`.

### Tooling

- Untracked `verify-and-push.ps1` (kept local) and added `*.ps1` to `.gitignore` so personal helper scripts are not committed.

## [0.4.2] - 2026-04-11

### Changed

- Converted `municipality-profile.md` → `municipality-profile.yaml` as canonical data source for `Statistics.tsx` (overview, stats, CMCI pillars, resources)
- Converted `barangay-list.md` → `barangay-list.yaml` as canonical data source for the barangay grid in `Statistics.tsx`
- `Statistics.tsx` now imports both YAML files via `js-yaml` and derives all rendered data from them; no hardcoded arrays remain
- Removed old MD files; cleared `reports-and-statistics/index.yaml` pages list

## [0.4.1] - 2026-04-11

### Changed

- "View Municipality Profile" link in home StatsSection now navigates to `/statistics` instead of the document viewer
- Barangay list in `Statistics.tsx` now sourced from `content/government/reports-and-statistics/barangay-list.md` (new file) instead of hardcoded data; all 36 Indang barangays with 2020 PSA population figures

## [0.4.0] - 2026-04-11

### Added

- New 404 Not Found page (`src/pages/NotFound.tsx`) with links to homepage and browser back navigation; registered as catch-all route in `App.tsx`

## [0.3.4] - 2026-04-11

### Changed

- Moved `logo.svg`, `logo-clear.svg`, and `favicon.svg` to `public/icons/`; updated all references in `index.html`, `SEO.tsx`, `Navbar.tsx`, and `Footer.tsx`

## [0.3.3] - 2026-04-11

### Changed

- Added official Indang government website link (`indang.gov.ph`) to the Resources section in the footer

## [0.3.2] - 2026-04-09

### Security

- Fixed CWE-134 (externally-controlled format string) in `src/lib/markdownLoader.ts` and `src/data/yamlLoader.ts`: user-controlled slugs are now passed as separate arguments to `console.error`/`console.warn` instead of being interpolated into the format string

## [0.3.1] - 2026-04-08

### Added

- Added `/government/reports-and-statistics/municipality-profile` — full DTI CMCI 2024 profile for Indang (149th nationally, Innovation rank 15th, all 5 pillars with 10 sub-indicators each)
- Created `content/government/reports-and-statistics/index.yaml` and `municipality-profile.md`
- Registered `reports-and-statistics` in `src/data/yamlLoader.ts` (`categoryIndexMap`)

### Changed

- Corrected CvSU Facebook link to `https://www.facebook.com/CaviteStateU` and added `website` field in `content/tourism/establishments.json`

## [0.3.0] - 2026-04-08

### Added

- Added **Tourism** as a navigation entry inside the Services dropdown in the Navbar (`src/data/navigation.ts`)
- Created `/sitemap` page (`src/pages/Sitemap.tsx`) — full portal sitemap with card grid layout linked from footer Quick Links
- Added `sitemap` route to `src/App.tsx`
- `EstablishmentCard` now displays real photos from `public/tourism/` for mapped entries (Bonifacio Shrine, St. Gregory Parish, CvSU Main Campus, CvSU Agri-Eco Tourism Park)
- Added `image` field support to `content/tourism/establishments.json`

### Changed

- Cards without photos now show a travel-related category icon on a soft colored background instead of the vite.svg placeholder
- Expanded `CATEGORY_COLORS` with `placeholder` and `icon` color tokens per category

## [0.2.0] - 2026-04

### Added

- Added Municipal Mayor to the presiding officer section
- Added Executive Office Directory page (`/government/departments/executive`) with data from `executive.json`
- Added Local Officials Directory page (`/government/departments/officials`)
- Added Sangguniang Bayan page with real councilor data
- Added `.env` configuration for local government website branding

### Changed

- Applied updated logo across all pages
- Restructured navigation to BetterTagaytay pattern
- Populated real Indang, Cavite data across tourism, statistics, and government sections
- Government navigation consolidated and route paths corrected

## [0.1.0] - Initial Release

### Added

- Initial BetterIndang portal scaffolded from BetterTagaytay reference
- React 19 + TypeScript + Vite + Tailwind CSS + React Router
- YAML-based content system for services and government pages
- i18next multilingual support (English / Filipino)
- Home, Services, Government, Transparency, Statistics, Tourism, Legislative pages
- Emergency hotlines bar and info bar (forex, temperature, datetime) in Navbar
- Footer with Quick Links and Resources
- AWS S3 deployment via Terraform
