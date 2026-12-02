# Article 002 - Production Review Evidence

Live article: https://wealthandscrubs.com/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/

Deployed source: `228484c558aa81acdc5ce32a9080c212a4a1d975` on `main`.

[Publication report](../../article-002-phase7-publication.md) | [Permanent maintenance record](../../page-records/article-002.md)

## Live Screenshots

Captured from the production URL, not localhost. Component screenshots preserve the listed viewport width and expand capture height to show complete controls; overflow/functional tests use normal device-height viewports separately.

| Width | Article opening | Side Hustle Finder | Income calculator |
| --- | --- | --- | --- |
| 1440px | [Desktop](opening-1440.png) | [Desktop finder](finder-1440.png) | [Desktop calculator](calculator-1440.png) |
| 820px | [Tablet](opening-820.png) | [Tablet finder](finder-820.png) | [Tablet calculator](calculator-820.png) |
| 390px | [Mobile](opening-390.png) | [Mobile finder](finder-390.png) | [Mobile calculator](calculator-390.png) |
| 320px | [Narrow mobile](opening-320.png) | [Narrow mobile finder](finder-320.png) | [Narrow mobile calculator](calculator-320.png) |

## Machine-Readable Evidence

- `prepublication.json`: production commit/version rollback point, existing workflow and normal-browser AMWA result.
- `build-comparison.json`: isolated production-style builds. Only Article 002 HTML and sitemap differ; the article exactly matches the approved direct build. Undated sitemap entries use existing filesystem timestamp fallbacks.
- `before-verification.json`: 47 live routes before publication and protected shared assets/planners hashes.
- `deployment.json`: successful Cloudflare build tied to the production merge commit, deployment and 100%-traffic version.
- `after-verification.json`: 47 live routes matching the expected release; only the article response changes; all 46 other bodies and protected assets remain unchanged. Includes 15 sections, metadata/schema, crawler responses, affiliate tracking, sharing asset and sitemap checks.
- `live-browser.json`: production URL, 3,840 pure combinations, live examples covering all 15 routes at four widths, native keyboard/reset/detail/anchor tests, internal links and no finder response-data requests. The Phase 6 exhaustive DOM matrix is reused rather than falsely claimed repeated live.
- `live-accessibility.json`: all article details expanded, measured text contrast, focus, labels, responsive overflow, image loading and 11 valid/20 invalid calculator cases at each width. Console/page-error arrays are empty.

## Reuse the Tests

After building with the repository's existing dependencies and available Playwright/Chrome runtime:

```sh
node scripts/check-side-hustle-finder.mjs
PREVIEW_ORIGIN=https://wealthandscrubs.com node scripts/check-article002-browser.mjs
PREVIEW_ORIGIN=https://wealthandscrubs.com node scripts/check-article002-accessibility.mjs
```

Set `PLAYWRIGHT_MODULE` to an existing absolute bundled `index.mjs` path when Playwright is not in project dependencies. Production test mode opts out of GA before page scripts, keeps live evidence separate and does not submit user information, create accounts or make purchases.

`scripts/check-article002-publication.mjs before|after` uses the isolated baseline/release snapshots under ignored `output/article002-phase7/`; those source archives are local rollback/comparison artifacts rather than runtime dependencies. Committed result files above are self-contained evidence for independent GitHub review.

Automated Chrome testing is not formal WCAG certification, a private affiliate-account check, manual assistive-technology/device testing or a production Core Web Vitals score.
