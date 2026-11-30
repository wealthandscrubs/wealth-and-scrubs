# Night Shift Task 3B: limited affiliate implementation

November 30, 2026. Unpublished branch: `codex/night-shift-visual-review`.

## Article changes

- Added short, original Uniform Advantage comparison notes to What's in Your Night Shift Bag? and Surviving an 8–12 Hour Shift.
- Added a compact Shop Night Shift Essentials section immediately before Related Reads. Four text-only categories cover work bags, footwear, compression socks, and hydration/accessories. Two columns on desktop/tablet, one on small phones; no product grid or new photographs.
- Added one primary retailer shopping button labeled Browse Uniform Advantage. Neither the label nor its surrounding copy claims that the link opens a product or category page.
- Moved the article's commission disclosure before the bag section, ahead of the first affiliate recommendation, and linked the existing Affiliate Disclosure page. Removed the duplicate end-of-article disclosure from this article-specific layout.
- Preserved the approved hero, photographs, index, article structure, Related Reads, URL, metadata, header, footer, and global CSS. No new scripts, calculator, checklist, products, prices, bonuses, or performance-heavy media.

## Implemented affiliate link

| Retailer | Network | Link | Article placements | Attributes |
| --- | --- | --- | --- | --- |
| Uniform Advantage | Impact | https://uniformadvantage.sjv.io/rEyxQd | One external shopping button in Shop Night Shift Essentials; contextual recommendations in the bag and on-shift sections lead readers toward this shopping selection | `target="_blank"`, `rel="sponsored nofollow noopener"` |

The original URL is unchanged, including the case-sensitive `rEyxQd` shortlink. A fresh redirect check returned HTTP 200 at `www.uniformadvantage.com`, with publisher ID `irpid=6872210`, a generated `irclickid`, `irgwc=1`, and `afsrc=1`. Generated click IDs were not copied into the article. This verifies the destination and tracking structure, not a commission payout or conversion.

No affiliate inventory was imported or edited. The article retains its automatic-linkification opt-out, so only the deliberate Uniform Advantage link is inserted.

## Grocery referral withheld

The supplied Ibotta referral is not in this article. No competing cashback/receipt apps were substituted.

[Ibotta's published Terms of Use](https://legal.ibotta.com/) restrict publishing personal referral codes on public websites to refer people the referrer does not personally know. The [help article](https://help.ibotta.com/hc/en-us/articles/115001602627-How-do-I-refer-a-friend) describes sharing with friends, but does not establish an exception permitting this public commercial website placement.

Required owner action: obtain written authorization from Ibotta covering Wealth & Scrubs' public website and this audience, or obtain an appropriate publisher agreement/link expressly permitting that use. Supply that approval before implementation. A working signup URL alone is insufficient. No referral benefit, signup bonus, or guaranteed grocery savings is advertised.

The implemented disclosure concerns retailer commissions only. No referral-reward disclosure is implied because no referral recommendation was added. If a referral is authorized later, disclose the separate conditional referral benefit before it.

## Product-specific links still needed

These are selection criteria and shopping ideas, not claims that a particular model has been tested or verified. The current approved retailer URL can remain in use without delaying the guide.

| Suggested item | Retailer / network | Proposed placement | Additional owner action |
| --- | --- | --- | --- |
| A cleanable nursing tote or backpack with suitable dimensions | Uniform Advantage / Impact | Bag section or curated essentials | Select an available item; provide its authorized Impact product deep link. Verify capacity and care instructions. |
| Nursing footwear matching facility requirements | Uniform Advantage / Impact | On-shift section or curated essentials | Select a model and provide an authorized product deep link; check sizing, grip specifications, and returns. No comfort guarantee. |
| Properly sized compression socks | Uniform Advantage / Impact | Bag/on-shift context or curated essentials | Select an item and provide its authorized deep link; confirm sizing and compression specifications. Preserve clinician-suitability caveat. |
| Cleanable tumbler or water bottle | Uniform Advantage / Impact | Curated hydration essentials | Select an item and provide its authorized product deep link; verify care instructions and workplace storage suitability. |
| Useful badge holder or small nursing accessory | Uniform Advantage / Impact | Curated accessories | Choose a genuinely needed item and provide an authorized product deep link. |

No invented product names, tracking URLs, generic product images, or nonfunctional product buttons were added. TWOPAGES, Cerqular, and other unapproved programs remain future opportunities in the approved Task 3A report only. Amazon remains excluded.

## Files changed

- `src/posts/2026-06-23-staying-healthy-on-night-shift.html`
- `src/assets/css/night-shift.css` (article-specific selectors only)
- `src/_includes/layouts/night-shift.njk` (this article's layout only)
- `docs/night-shift-task3b-implementation.md` (this unpublished report)

Internal links: added one descriptive in-page link to the shopping heading and one link to the existing Affiliate Disclosure page. No existing internal URL was changed or removed.

## Validation and screenshots

- Full Eleventy build passed; `git diff --check` passed.
- 40 unique local article/page/fragment links checked: all return HTTP 200 with required anchors present. No internal links needed repair.
- Reviewed at 1440, 820, 390, and 320 pixels. No article overflow, missing images, duplicate IDs, or browser JavaScript errors. Document scroll width matches each viewport.
- Exactly one sponsored retailer link, one article disclosure before the bag recommendations, four category descriptions, and no product photographs. No Ibotta, Amazon, TWOPAGES, or Cerqular links in the article.
- Approved hero styles, Related Reads markup, nine index links, and all five editorial photos retained. Native index navigation and mobile menu checks passed.
- Shopping CTA is 50px tall at each width. Keyboard focus outline is visible; Enter opens Uniform Advantage in a new tab while retaining the article in the original tab.
- A pre-existing shared-header element extends slightly beyond the 1440px viewport. It is outside the article, causes no document horizontal scrolling in these checks, and was not changed under this article-only scope.
- Reviewed the added wording for originality: it is independently written comparison guidance, not retailer copy, product claims, or personal-test claims.

Screenshots (full article):

- `output/playwright/night-shift-task3b-1440.png`
- `output/playwright/night-shift-task3b-820.png`
- `output/playwright/night-shift-task3b-390.png`
- `output/playwright/night-shift-task3b-320.png`

Shopping detail crops: `output/playwright/night-shift-task3b-shopping-{width}.png` at the same four widths. Validation evidence: `output/playwright/night-shift-task3b-validation.json` and `output/affiliate-review/night-shift-task3b-retailer-check.json`. All are local and unpublished.

Local preview: [Night Shift Survival Guide](http://127.0.0.1:8082/2026/06/23/staying-healthy-on-night-shift/).

## Approval boundary

No publication, deployment, production merge, unrelated-page changes, additional photographs, or Task 4 work. Await owner approval.
