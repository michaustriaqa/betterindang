# Session context

State of the work as of 2026-11-29, for picking it up in a new session. Update or delete this file when it goes out of date.

## Where things stand

| Version          | Content                                                   | State                                                                |
| ---------------- | --------------------------------------------------------- | -------------------------------------------------------------------- |
| 0.7.5            | MDRRMO number hotfix for the live site (`main`)           | Patch ready, not known to be applied or released                     |
| 0.17.0 to 0.19.0 | Updates taken offline, drafting tool, Explore redesign    | Committed on `develop`                                               |
| 0.19.1           | Same MDRRMO fix for `develop` (Services handoff, Phase 1) | Committed on `develop`                                               |
| 0.19.2           | This document                                             | Committed on `develop`                                               |
| 0.20.0           | Services redesign (Phase 2)                               | Plan approved, no code written; the owner wants 0.7.5 released first |

These commits were local only when this was written. Check `git status` for the push state.

## Standing rules from the owner

- Do not commit or push until asked. No AI attribution in commits or PRs.
- The redesign on `develop` becomes 1.0.0 when it launches to `main`. Keep 0.x until then.
- `docs/handoff/` and `docs/handoff-services/` are local references: not committed, linted or formatted.
- Do not commit the pending change to `.claude/skills/branding-consistency/SKILL.md`. It is an old version from `main`.
- Never print or commit `.env.local`.
- Follow handoff designs exactly: no restyling, rewording or added sections.
- Announcements and the calendar stay in the repo but unrouted. The drafting tool is parked. The CMS is undecided.

## Hotfix 0.7.5

- Patch: `docs/handoff-services/mdrrmo-0.7.5.patch` (local, ignored by git), made from `origin/main` at `cdbbd3f`. If `main` has moved, run `git apply --check` first.
- Create a worktree **outside** the repo: `git worktree add ../betterindang-hotfix -b fix/mdrrmo-hotlines origin/main`.
- Verified: the patch applies, and lint and build pass using the packages installed for `develop`. Not verified: a build with `main`'s own packages, `main` against the remote, the hotline bar at 360px, and test calls to the numbers.
- When `develop` merges to `main`, expect conflicts in version files, the changelog and `Navbar.tsx`. Keep `develop`'s side and the 0.7.5 changelog entry.

## Next: Services redesign (Phase 2, 0.20.0)

Source: `docs/handoff-services/HANDOFF.md`. Read it in full first. The owner approved this plan with all four default decisions.

| File                                                                                       | Change                                                   |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `content/services/directory.json` (new)                                                    | Byte-for-byte copy of `data/service-directory.json`      |
| `src/lib/services.ts`, `services.test.js` (new)                                            | Search, grouping, counts, section split; tests first     |
| `src/data/serviceDirectory.ts` (new)                                                       | Typed JSON import                                        |
| `src/components/services/ServicesLayout.tsx` (new)                                         | Scope wrapper, breadcrumb, shared pieces                 |
| `src/components/services/ServicesHub.tsx`                                                  | Rewrite: hub and search, `?q=` sync with replace         |
| `src/components/services/ServiceCategory.tsx` (new)                                        | One component for all ten categories                     |
| `src/pages/services/BusinessPermit.tsx` (new)                                              | `/services/business/permit-online`                       |
| `src/pages/Services.tsx`                                                                   | Thin switch; keep the "Category not found" banner        |
| `src/App.tsx`                                                                              | Permit route, before `/services/:category/:documentSlug` |
| `src/index.css`                                                                            | `.services-scope` (content-box) and focus styles         |
| `src/pages/Sitemap.tsx`, `scripts/generate-sitemap.js`, `public/sitemap.xml`               | Permit page                                              |
| `src/pages/YakapInteractive.tsx`                                                           | Clinic button and dated note near the registration steps |
| `content/explore/directory.yaml`, `src/data/explore.ts`, `src/pages/explore/Directory.tsx` | Water district contacts (handoff addendum)               |
| `eslint.config.js`                                                                         | Ignore `docs/handoff-services` if it is linted           |
| `CLAUDE.md`, changelog, version files                                                      | Docs and version                                         |

Keep unchanged: Navbar, Footer layout, Hero, Home, `ServicesSection`, `serviceGroups.ts`, old guides and category `index.yaml` files.

Approved decisions:

1. Old guides: keep routes and sitemap entries, change nothing, list the problem files.
2. YAKAP: keep the live page; add one button and the note.
3. `0928-123-4567`: removed (done in Phase 1).
4. Removed features: accepted. Filipino text on the hub and categories, guide search, guide links on category pages, search extras, the hub contact panel, jump rail and MDRRMO number. `#safety` becomes `#safety-emergencies`.

### Findings to keep in mind

- `HOTLINES` is in `src/data/hotlines.ts` on `develop` and is also used by Home, Contact and `ServicesHub`.
- JSON matches the design: 10 areas, 77 tasks, 28 unconfirmed. Group ids differ from `serviceGroups.ts` (`safety` there).
- There is no reference HTML for Directory; use `design/Directory.dc.html` for the water district entry.
- New MDRRMO rows in the office directory have no Filipino translation.
- Old guides with problems: trunkline 415-0033 in the four `garbage-waste-disposal` guides and two `health-services` guides; wrong article in `business/apply-for-barangay-clearance-and-mayors-business-permits.md`; empty `business/rent-stalls-in-public-markets.md`; 20 listed guides have no markdown.
- Design oddities to report, not fix: RHU address (Poblacion IV, YAKAP guide says Poblacion 1); MDRRMO address (Poblacion III, directory says Poblacion I); working permit badge "Online" while the note says "Soon"; Business lists 460-4708 twice; local 206 and 217 cannot be dialled by the link.
- The portal links, Linktree and one manual returned HTTP 200. Three manuals and the feedback form were not checked.

## Before v1

- Confirm: 1611/1655/1897/1906 dates, museum hours, festival, 1st vs 3rd income class, school figures, health and utility entries, Pantihan Falls location, rights to the three photos.
- Write Filipino copy for the five Explore pages (and Services, if wanted).
- Fix six high npm vulnerabilities and the bare discord.gg links. Decide on the CMS.
- Compare the Explore pages with their design in a browser. This has not been done.

## Working in the sandbox

- It cannot bind a port, run a browser, reach GitHub over SSH, or write `.git/worktrees`, `.git/config` or `.claude/skills`. For browser checks, set `sandbox.network.allowLocalBinding: true` or run `npm run dev` yourself.
- Pages can be checked without a browser using Vite `ssrLoadModule` in a temporary script.
- Last verified on 0.19.1: 49 tests pass, build passes, lint 0 errors and 2 existing warnings.
