# Romance Guide verification — 2026-11-03

READY TO DEPLOY (local implementation verified; no commit, push or deployment performed).

## Scope and preflight

- Initial `git status --short`: empty. Existing node_modules was present; no install or dependency upgrade.
- No root AGENTS.md was present. Read README.md, package.json, all existing validation/SEO/artifact/freeze/expansion scripts, and `.github/workflows/deploy.yml`.
- Next.js 16 App Router, static export, shared Header/Footer, catch-all routes populated from content/registry.ts. Production URL comes from existing configuration: https://dragnwash.github.io/.
- Existing routes (22): `/`, `/beginner-guide/`, `/endings-guide/`, `/characters/`, `/controls-and-tools/`, `/vr-mod/`, `/how-to-escape/`, `/gameplay/`, `/mods/`, `/characters/ryan/`, `/characters/conrad/`, `/characters/alexander/`, `/download-and-platforms/`, `/updates/`, `/speedrun/`, `/games-like-drag-n-wash/`, `/secrets-and-easter-eggs/`, `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/copyright/`.
- No existing romance-guide route or dedicated cross-character romance overview. Exactly one content HTML route added.
- Baseline typecheck/lint passed. The first baseline build hit a sandbox restriction creating a tsx IPC pipe; the same npm build command succeeded outside that restriction. No scripts were weakened to bypass it.

## Files

New:

- `content/romance-guide.ts`: unique page content, metadata fields, FAQ, source/review notes; existing template renders it.
- `QA_ROMANCE_REPORT.md`: this verification record.

Modified:

- `content/expansion-pages.ts`: import and register one new page.
- `content/registry.ts`: navigation-only Resources collection; the frozen homepage resource grid retains its previous collection.
- `components/site/site-header.tsx`: use existing Resources entry; move Controls & Tools, VR Mod, and How to Escape into existing More menu; desktop breakpoint 1280px; drawer, focus, active link, touch targets and outside-close handling.
- `app/globals.css`: only the two Header navigation style media-query breakpoints (768px → 1280px).
- `app/layout.tsx`: Footer receives the navigation Resources collection, adding one text link.
- `scripts/validate-config.ts`: recognize the actual navigation Resources collection as inbound discovery.
- `scripts/qa-expansion.mjs`: add romance route to existing complete checks and enforce its word-count range.

No dependency, frozen baseline, existing page content, advertising or analytics source changes. Next.js regenerated next-env.d.ts during builds; its original content was restored.

## Final page

- URL/canonical: https://dragnwash.github.io/romance-guide/
- Title: `Drag'n Wash Romance Guide: Ryan, Conrad & Alexander`
- Description: `Follow the Drag'n Wash romance routes for Ryan, Conrad, and Alexander. Learn key choices, route guidance, and how romance connects to endings.`
- H1: `Drag'n Wash Romance Guide` (exactly one).
- Rendered English word count: **1,364**, counting decoded text inside main with the repository's English token regex. Existing expansion QA's whitespace/entity method reports **1,387**. Both counts include visible TOC/sidebar/related text; neither includes Header/Footer or metadata.
- Reuses shared page template, existing typography, breadcrumbs, ad slots and analytics.
- WebPage, BreadcrumbList, FAQPage parse successfully. All three FAQ question/answer pairs match the visible FAQ.
- OG and Twitter metadata follow existing pageMetadata implementation; canonical is self-referencing.
- Sitemap automatically includes the registered route with lastmod `2026-11-03`; robots permits crawling. No sitemap/robots source edit was needed.
- Official itch.io description checked for premise, comfort/request relationship, three endings and approximate length. Historical character and bug context uses existing repository sources; exact romance thresholds, answer scripts and lock-ins are explicitly unconfirmed.

## Old-page contextual link whitelist

Ryan, Conrad, Alexander and Endings Guide: all skipped; zero body links added and zero anchor text changes. The current content renderer supports plain paragraphs and separate link cards, rather than inline rich text. Existing related sections offer no inline-link field; adding a card would exceed the requested one-sentence exception. Optional body links were omitted to preserve the existing page structures. All pages instead receive the authorized shared Header/Footer discovery.

The new page naturally links to all four existing guides. No other old page body was changed.

## Navigation and browser verification

- 1280px and wider: single-row desktop navigation, Resources → Romance Guide. Existing lower-priority guide links remain accessible in More.
- Below 1280px: hamburger → Resources accordion → Romance Guide; drawer scrolls if necessary.
- Both variants use real static anchor elements. With JavaScript disabled, both Header anchor variants remain present in HTML; the shared Footer link is also crawlable.
- Header height remains 76px in the tested glass/wiki theme. Current page uses aria-current; toggle buttons expose expanded state and controlled element IDs.

| Viewport | Overflow / overlap / truncation | Keyboard, Esc, outside close | Romance click / active / focus | Result |
| --- | --- | --- | --- | --- |
| 360×800 | None | PASS | PASS | PASS |
| 390×844 | None | PASS | PASS | PASS |
| 768×1024 | None | PASS | PASS | PASS |
| 1024×768 | None | PASS | PASS | PASS |
| 1280×800 | None; desktop single row | PASS | PASS | PASS |
| 1440×900 | None; desktop single row | PASS | PASS | PASS |

Screenshots of open/closed navigation were captured for all six sizes and visually reviewed. Link target height is 44px, focus outline visible, and the main heading starts below the Header. The temporary menu overlay closes normally and the closed Header does not cover page content.

Evidence (ignored local artifacts): `.tmp/romance-qa/romance-{width}-open.png`, `romance-{width}-closed.png`, `viewports.json`, `romance-viewports.log`.

## Commands and checks

| Command | Baseline | Final |
| --- | --- | --- |
| `git status --short` | clean | only scoped files listed above |
| `npm run typecheck` | PASS | PASS |
| `npm run lint` | PASS | PASS |
| `npm run validate` | PASS | PASS |
| `npm run build:site` | PASS | PASS |
| `npm run audit:seo` | PASS | PASS |
| `npm run qa:artifact` | PASS | PASS |
| `npm run qa:freeze` | PASS | PASS |
| `npm run qa:expansion` | PASS | PASS |
| `npm run build` (full production pipeline) | PASS | PASS |
| `git diff --check` | PASS | PASS |

SEO audit: **22 → 23 content pages, 0 errors, 1 pre-existing advisory**. The advisory is unchanged low keyword density on `/updates/` (0.08% versus its 0.3–2% target); the auditor calls it “review suggested”. No new warning on the romance page. Four technical/error HTML files are excluded by the existing SEO audit.

Artifact QA recognizes 20 registry routes plus homepage, sitemap, robots and static assets; the separate SEO audit additionally verifies the two standalone pages.

Freeze QA: PASS for all 12 pinned traffic pages. Freeze script and freeze-baseline.json are unchanged. A supplemental pre/post HTML comparison checked **all existing main elements byte-for-byte**, plus title, every meta tag, canonical and JSON-LD. All unchanged, including homepage and the four optional-link pages (25 HTML files with main, including error variants; 22 content pages).

Additional checks: new output is nonempty, has one H1, no broken internal paths among its 85 anchor elements, and every generated shared Header has a static romance link. Sitemap/canonical/output path agree. The existing SEO audit checks internal links across the site.

At 390px and 1440px, live DOM inspection found one each of GA loader, GA initialization, banner script, native ad script and social ad script, plus one banner and one native slot. Mobile and desktop banner variants match their viewports. Third-party creative delivery itself is controlled by the providers; this verifies injection counts and retained integration behavior.

Build evidence: `.tmp/romance-qa/baseline-build.log`, `romance-build.log`, `romance-integrations.log`, `romance-ad-counts.log`.

## Diff and final state

`git diff --stat` for tracked files:

```text
 app/globals.css                 |  4 ++--
 app/layout.tsx                  |  4 ++--
 components/site/site-header.tsx | 32 ++++++++++++++++++++++----------
 content/expansion-pages.ts      |  2 ++
 content/registry.ts             | 10 ++++++++--
 scripts/qa-expansion.mjs        |  4 ++++
 scripts/validate-config.ts      |  8 ++++----
 7 files changed, 44 insertions(+), 20 deletions(-)
```

Additionally untracked: `content/romance-guide.ts` (110 lines) and this report. No unrelated modifications, build artifacts, caches or IDE files in git status. No commit/push/deploy performed.

**READY TO DEPLOY**
