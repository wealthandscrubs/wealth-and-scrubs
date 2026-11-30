# Task 5: Night Shift engagement implementation

Completed November 30, 2026. Unpublished branch: `codex/night-shift-visual-review`.

## Preliminary verification

Before implementation, the owner was given Task 3B and Task 4 status:

- Uniform Advantage's original `https://uniformadvantage.sjv.io/rEyxQd` remains the only affiliate link in this article, with sponsored attributes and the commission disclosure before the bag section. The prior destination check confirmed publisher ID 6872210. Actual conversion/commission credit has not been tested.
- Ibotta remains withheld pending appropriate public website authorization. Optional product-specific Impact links are still missing. No affiliate changes were made in Task 5.
- The calculator had passed 14 math tests, 32 browser calculation scenarios, and 20 invalid-input scenarios. All were rerun as part of this task's regression checks.

## Checklist

- Added Your Night Shift Survival Checklist immediately after Managing Your Days Off and before Shop Night Shift Essentials.
- Preserved all 12 owner-specified items, grouped under Before Your Shift, During Your Shift, and After Your Shift.
- Used native labeled checkboxes, accessible collapsible details/summary groups, a 0–12 progress indicator, polite progress announcement, and Reset checklist button.
- Desktop/tablet initially shows all three groups in columns. Phones initially show the first group open and the other two collapsed. Visitors may open or close any group; checking remains independent of its collapsed state.
- Progress persists only on this browser/origin using `wealthandscrubs:night-shift-checklist:v1`. Stored content contains a version number and a whitelist of checked item IDs only: no account, name, email, dates, notes, patient information, server submission, or new tracking.
- Reset clears only this checklist's key, preserving unrelated browser storage. Clearing browser data/private browsing can remove progress; no cross-device or account synchronization is implied.
- Corrupt, oversized, unknown-version, duplicate, and unknown-item stored content is ignored or filtered safely. Blocked/full storage falls back to working visit-only progress, with a short status message.
- With JavaScript disabled, native checkbox/category interaction still works. The automatic progress/reset toolbar stays hidden rather than becoming a nonfunctional control.
- Added no photographs, libraries, forms, second related section, or new affiliate program. The checklist module is 2,378 bytes uncompressed and is loaded only through this article's layout.

## Digital products and email

See the separate `docs/night-shift-digital-products-and-email-review.md` recommendation report.

Existing LPN/CNA/sample planner PDFs are relevant local artifacts, but no working approved purchase/download link was identified. The public planner page uses placeholder anchors, the public shop route returns 404, and candidate public URLs for those local PDFs return 404. These candidates were audit probes, not broken links introduced to the article. Completion/print quality was not certified by this availability audit.

No working newsletter signup configuration was found in the reviewed repository or public homepage/planner HTML. Mailto waitlists are not newsletter enrollment. No product promotion, unavailable download, purchase button, email capture form, new provider, or mailing-list promise was added.

## Testing

- Full Eleventy build passed; `git diff --check` passed.
- All 18 automated Node tests passed: 14 savings-calculator tests and four checklist storage-validation tests.
- Chrome checks passed at 320, 390, 820, and 1440 pixels: all 12 checkboxes, individual check/uncheck, keyboard Space, category Enter/collapse, progress 0/1/12, reset, partial-state reload restoration, corrupt-state recovery, duplicate/unknown ID filtering, and preservation of unrelated storage.
- Simulated blocked storage and quota/write failures: checking, progress, and reset remained functional; visit-only messaging appeared; calculator still worked; no JavaScript errors.
- No-JavaScript check: native checkboxes and collapsible groups worked; nonfunctional toolbar hidden; calculator fallback preserved.
- Calculator rerun at all widths: eight math scenarios per width (32 total), including zero, decimals, negative savings, and maximum bounds, plus five invalid-input scenarios per width (20 total), slider keyboard interaction, synchronization and reset.
- Calculator reset preserves checklist choices. Checklist reset preserves the calculator's current values/results.
- Exactly one Related Reads section, with unchanged source markup and its original four relevant nursing/self-care/meal-prep/snack guides. All internal links/anchors (43 unique destinations) return HTTP 200 with valid fragment targets. No link repairs were needed and no new internal destinations were added.
- Approved calculator source, affiliate section, disclosure, hero styles, and Related Reads are unchanged. All five editorial photographs remain. Existing navigation/mobile-menu behavior passes.
- No article overflow, missing images, duplicate IDs, browser errors, or document horizontal scrolling at the four tested widths. The pre-existing small 1440px shared-header edge overflow remains outside this article-only scope and was not changed.

Test command:

```sh
node --test scripts/night-shift-savings.test.mjs scripts/night-shift-checklist.test.mjs
```

Local evidence: `output/playwright/night-shift-task5-validation.json` and `output/task5/product-email-audit.json`.

## Screenshots and preview

Full article:

- `output/playwright/night-shift-task5-320.png`
- `output/playwright/night-shift-task5-390.png`
- `output/playwright/night-shift-task5-820.png`
- `output/playwright/night-shift-task5-1440.png`

Checklist detail crops: `output/playwright/night-shift-task5-checklist-{width}.png`. Refreshed calculator detail crops also available as `night-shift-task5-calculator-{width}.png`.

[Local preview at checklist](http://127.0.0.1:8082/2026/06/23/staying-healthy-on-night-shift/#night-checklist-heading)

## Files changed

- `src/posts/2026-06-23-staying-healthy-on-night-shift.html`
- `src/assets/css/night-shift.css` (checklist-scoped rules only)
- `src/_includes/layouts/night-shift.njk` (article-only module and stylesheet version)
- `src/assets/js/night-shift-checklist.js` (new)
- `scripts/night-shift-checklist.test.mjs` (new)
- `docs/night-shift-task5-engagement.md` (this report)
- `docs/night-shift-digital-products-and-email-review.md` (new recommendation report)

Internal links fixed: none needed; existing destinations retained and verified. Affiliate links fixed/added: none. Manual follow-ups remain product fulfillment/approval, a functional email signup destination, Ibotta permission, and optional product-specific affiliate links. None blocks the checklist review.

No unrelated-page edits, global styling changes, Amazon restoration, Task 6 work, production merge, deployment, or publication. Await owner approval.
