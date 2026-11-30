# Affiliate review: Amazon withdrawal and Night Shift Task 3

Reviewed November 30, 2026. Unpublished review branch only.

## Owner correction

Amazon Associates participation has ended. No Amazon products were added to the Night Shift Survival Guide. Removed 28 existing Amazon shopping buttons from the Nursing Essentials guide and 28 Amazon entries from each active affiliate inventory, including the legacy import CSV so a future sync cannot restore them. The original CSV entries are retained in `affiliate-archive/amazon-retired-2026-11-30.csv` for recovery only; this directory is not published by Eleventy.

Removed the Amazon Associates sentence from the shared footer, both article layouts, Affiliate Disclosure, Privacy Policy, Disclaimer, and Terms & Conditions. General affiliate disclosures and their links remain. No design tokens or shared CSS changed. Nursing Essentials product descriptions remain; its introduction now identifies the old prices as historical examples, not current offers.

## Files changed

- `affiliate-links.csv`
- `Affiliate_Database.csv`
- `src/_data/affiliate-links.json`
- `src/_includes/layouts/base.njk`
- `src/_includes/layouts/post.njk`
- `src/_includes/layouts/night-shift.njk`
- `src/pages/affiliate-disclosure.html`
- `src/pages/privacy-policy.html`
- `src/pages/disclaimer.html`
- `src/pages/terms-and-conditions.html`
- `src/posts/2026-06-23-affordable-nurse-must-haves.html`
- `docs/affiliate-archive/amazon-retired-2026-11-30.csv` (added, unpublished archive)
- `docs/night-shift-affiliate-review.md` (this report)

## Remaining Night Shift opportunities

No replacement products, shopping buttons, prices, or product images were added. The requested 4–6-product shopping selection cannot responsibly be completed from the retired Amazon links. Existing editorial photographs, article copy, index, and related reading are unchanged.

| Product opportunity | Retailer | Network | Article placement | Owner action |
| --- | --- | --- | --- | --- |
| Blackout curtains or sleep mask | Owner-selected non-Amazon retailer | Not established in inventory | Mastering Daytime Sleep | Supply an approved product tracking link and confirm intended product. |
| Cooling pillow or white-noise machine | Owner-selected non-Amazon retailer | Not established in inventory | Mastering Daytime Sleep | Select a relevant product; provide approved link. No sleep-treatment claims. |
| Work bag or compression socks | Uniform Advantage is recorded as approved in the owner's November 28 inventory in the shared checkout | Impact | Work bag / curated essentials | Supply specific approved product links; the retailer-level link alone does not confirm a product recommendation. |
| Insulated lunch bag, meal containers, or food warmer | Owner-selected non-Amazon retailer | Not established in inventory | Food / curated essentials | Supply product links; verify food-storage or heating specifications and workplace suitability. |
| Water bottle or tumbler | Owner-selected non-Amazon retailer | Not established in inventory | Work bag / curated essentials | Supply approved product link. |
| Hand cream or comfortable sleepwear | Owner-selected non-Amazon retailer | Not established in inventory | Post-shift reset | Supply approved product links; confirm suitability without medical claims. |
| Grocery receipt rewards | Fetch | Direct referral; duplicate inventory also labels CJ, but supplied URL is a referral link | Food and grocery costs | Confirm public/business use is permitted by current referral terms and test code DMPM2M in the app. |

The supplied Fetch URL redirects to Fetch successfully (HTTP 200 in Chrome). Its first redirect preserves DMPM2M, but the final desktop URL is the generic homepage; app attribution and referral credit cannot be verified without an eligible signup. It has not been added to this article as a verified monetization link.

## Checks and limitations

- No Amazon URLs remain in `src` or the active affiliate CSV. Archive entries must not be re-imported.
- No affiliate products added; no affiliate links silently substituted.
- No internal URLs changed or removed by this correction.
- Keep the general affiliate disclosure before the first recommendation when future non-Amazon recommendations are introduced.
- Current Amazon-only shopping selection is deferred, not represented as completed Task 3.
- Shared-checkout pending changes were not overwritten; this work remains isolated on `codex/night-shift-visual-review`.
- Previously known shared-header overflow at 1440px remains outside this correction's scope.
- No publication or deployment authorized or performed.

## Validation

- Eleventy full build passed.
- No Amazon URLs or Associates statements in site source, built output, or either active CSV.
- 191 internal link occurrences checked across six affected article/legal routes: no missing paths or fragment targets.
- Night Shift screenshots refreshed at 320, 390, 820, and 1440 pixels in `output/playwright/night-shift-amazon-removal-{width}.png`.
- All five editorial photos retained; no missing images, article overflow, JavaScript errors, or duplicate IDs at any tested width. Index navigation and mobile menu checks passed.
- Approved Night Shift content, hero styles, and Related Reads are unchanged. Shared-header overflow noted above is pre-existing; viewport scroll widths equal the tested widths.

## Primary references used during the audit

- [Amazon Associates disclosure requirements](https://affiliate-program.amazon.com/help/node/topic/GPXFHVYZMTGPUMPE): reviewed before the owner withdrew Amazon; no new Amazon disclosure or recommendations were added.
- [Fetch FAQ](https://fetch.com/faq): receipt rewards explanation.
- [Fetch terms](https://fetch.com/terms-of-service): referral conditions can vary; a successful page response does not establish referral eligibility or payment.
