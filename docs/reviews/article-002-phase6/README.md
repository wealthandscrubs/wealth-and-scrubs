# Article 002 - Phase 6 Review Evidence

No merge or publication. Review branch: `codex/article-002-core-rebuild`.

[Publication-readiness report](../../article-002-phase6-readiness.md)

## Changed Finder Screenshots

Only the modified finder and its updated recommendation state were recaptured. The approved article design and calculator have not been redesigned.

| Width | Updated finder | CNA / existing-resource results |
| --- | --- | --- |
| 1440px | [Desktop](finder-1440.png) | [Desktop results](existing-resources-1440.png) |
| 820px | [Tablet](finder-820.png) | [Tablet results](existing-resources-820.png) |
| 390px | [Mobile](finder-390.png) | [Mobile results](existing-resources-390.png) |
| 320px | [Narrow mobile](finder-320.png) | [Narrow mobile results](existing-resources-320.png) |

Result close-ups show a CNA selecting home-based work, no new startup budget, under five hours and flexible income, with existing resources confirmed. Tutoring remains limited to demonstrable peer/prerequisite knowledge. The expanded research result distinguishes M3 membership applications from paid-study acceptance and Sermo's RN-specific guidance.

Screenshots preserve the actual viewport width; the capture height expands to show the complete component. Full-article overflow checks separately use normal desktop/tablet/mobile viewport heights. The existing desktop header overhang is outside this article's scope.

Previous unchanged states: [Phase 5 no-match screenshots and review](../article-002-phase5/README.md), [approved calculator report](../../article-002-phase4-calculator.md), [article presentation report](../../article-002-phase2a-reader-experience.md).

## Evidence

- [Browser matrix and responsive checks](validation.json): exhaustive rendered finder matrix, keyboard, reset, all routes, anchors, internal links, unchanged calculator and no finder response-data requests.
- [Expanded article and calculator accessibility checks](accessibility.json): all four widths, sampled text contrast, focus, labels, image decoding, 11 valid calculator cases and 20 invalid browser cases per width.
- [SEO, affiliate, calculation and external-link audit](audit.json): parsed JSON-LD, canonical, sitemap, 11 pure calculation cases, 45 rejected values and each external HTTP result.
- [Portable finder regression](unit-tests.json): 3,840 combinations, 15 reachable routes and calculator sanity checks.
- [Generated-output preservation](preservation.json): baseline/final hashes; only article HTML and sitemap changed among existing HTML/XML outputs.
- [Secondary external-link review](external-review.md): separates automated 403 results from independently retrieved official documentation and the remaining exact-link check.

## Reproduce

Run from the repository root with its existing dependencies:

```sh
node node_modules/@11ty/eleventy/cmd.cjs --quiet
node scripts/check-side-hustle-finder.mjs
node scripts/audit-article002-phase6.mjs
```

Serve `_site/` locally. With Playwright available in the review runtime:

```sh
PREVIEW_ORIGIN=http://127.0.0.1:8082 node scripts/check-article002-browser.mjs
PREVIEW_ORIGIN=http://127.0.0.1:8082 node scripts/check-article002-accessibility.mjs
```

If Playwright is bundled outside project dependencies, set `PLAYWRIGHT_MODULE` to its absolute `index.mjs` path. No website dependency was added. Browser tests launch installed Chrome. `PHASE6_CHECKPOINT` optionally enables pre-edit source/output comparisons when a local baseline snapshot is available; committed preservation evidence records the actual development comparison. It is not required for independent functionality tests.

The scripts write ignored local artifacts to `output/playwright/`. The audited copies above are committed for review. Native keyboard/DOM checks and sampled text-contrast calculations are not a manual screen-reader audit, Safari/device certification, legal review or production Core Web Vitals score.
