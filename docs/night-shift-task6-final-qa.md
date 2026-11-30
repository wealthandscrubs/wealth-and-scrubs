# Night Shift Survival Guide: Task 6 final optimization and QA

Reviewed November 30, 2026. Unpublished branch: `codex/night-shift-visual-review`.

**Status:** Task 6 implementation and local validation complete, with the limitations below. No publication, deployment, production merge, additional article redesign, affiliate expansion, or new tracking service. Final publishing authorization is still required.

## Files changed in Task 6

| File | Change |
| --- | --- |
| `src/posts/2026-06-23-staying-healthy-on-night-shift.html` | Article-specific SEO title, description, modified date and sharing-image metadata; responsive sizes for the four existing body photographs. No prose or affiliate changes. |
| `src/_includes/layouts/night-shift.njk` | Responsive sizes for the existing hero; eager/high-priority loading preserved. |
| `src/_includes/layouts/base.njk` | Optional sharing-image dimensions/type/alt and publication/modification metadata; optional true modified-date fallback in BlogPosting. Only this article supplies the new fields. No header, footer, navigation, analytics initializer, or styling changes. |
| `src/sitemap.njk` | Honor an explicit article modified date; only this article's sitemap lastmod changes. |
| `scripts/night-shift-savings.test.mjs` | Add the required five-shift calculation regression case. |
| `scripts/night-shift-final.test.mjs` | Add generated SEO/social/schema, sitemap date, heading, image, index, disclosure and affiliate regression checks. |
| `docs/night-shift-task6-final-qa.md` | This completion report and owner follow-ups. |

The build also generates optimized image derivatives and HTML/XML locally. The five original photo files are unchanged. Existing CSS, calculator JavaScript, checklist JavaScript, global JavaScript, affiliate inventory and unrelated source pages are unchanged.

## SEO

- SEO title: **Night Shift Survival Guide for Nurses | Wealth & Scrubs**.
- Meta description: **Survive night shift with practical nursing tips, sleep strategies, work essentials, an interactive savings calculator and a night shift survival checklist.**
- Visible H1 remains **The Night Shift Survival Guide**; exactly one H1. Sections use H2 and Related Reads titles use H3, with no skipped levels in the article.
- Original publication date preserved: **2026-06-23**. Updated modification date: **2026-11-30**, consistent in BlogPosting, article social timestamps and sitemap lastmod. The visible health-review date already says November 30, 2026.
- URL, slug and canonical preserved: [Night Shift Survival Guide](https://wealthandscrubs.com/2026/06/23/staying-healthy-on-night-shift/). Canonical and og:url contain no campaign parameters or fbclid.
- BlogPosting JSON-LD parses and includes the real headline, description, author, publisher reference, image, publication/modification dates and canonical mainEntityOfPage. No invented reviews, ratings or FAQ schema. See [Google's Article documentation](https://developers.google.com/search/docs/appearance/structured-data/article).
- Generated robots/googlebot directives allow indexing. Repository robots.txt allows the route; the live robots.txt also permits ordinary search crawling. The sitemap includes the article. Indexability is prepared, not a guarantee of Google indexing or rankings; deployment headers and Search Console must be checked after approved publication.
- All meaningful article images have descriptive alt text and generated width/height attributes. The shared monogram's empty alt is decorative inside a home link that already has an accessible name.
- **43 unique local internal paths/anchors passed**, including all ten index destinations, calculator resources, affiliate/legal links, navigation, footer and Related Reads. All 24 distinct root-relative public destinations/fragment combinations also returned 200 with their fragments present. No article internal URL needed replacing.
- Ten other generated pages link into this article, including the homepage, Nursing Life hub, blog and related nurse articles; it is not orphaned. No additional repetitive links added.

## Social sharing

- Open Graph and large-image X/Twitter cards use the same verified SEO title/description and clean canonical.
- Sharing image: existing `night-shift-nurse-editorial.webp`, **1536 x 1024**, **75,390 bytes**, MIME **image/webp**. OG dimensions/type and OG/Twitter image alt now describe this actual image. No new promotional image or crop.
- The image is accessible locally at `/assets/uploads/night-shift-nurse-editorial.webp` (200). Its intended production URL currently returns **404 because the approved redesign assets remain unpublished**. This is an expected release dependency, not a reason to substitute an unrelated image. The later authorized deployment must include the existing source image and generated responsive assets, not just the HTML.
- Facebook/Pinterest crawler rendering and cached share previews cannot be certified for unpublished metadata. After approval and deployment, verify the public image/metadata and refresh the Facebook cached preview before repromotion. Do not promote the unpublished preview as live.

## Affiliate verification

- Exactly one outbound affiliate CTA: [Browse Uniform Advantage](https://uniformadvantage.sjv.io/rEyxQd), **Impact**, owner-supplied short link preserved exactly.
- Fresh redirect verification reached `www.uniformadvantage.com` with HTTP 200, a generated `irclickid`, publisher **irpid=6872210**, `irgwc=1` and `afsrc=1`. The intermediate Impact link retained advertiser/program routing. No tracking parameter was replaced or invented.
- CTA retains `target="_blank" rel="sponsored nofollow noopener"`; its wording identifies the retailer, not a product-specific destination.
- The clear article disclosure remains **before What's in Your Night Shift Bag?**, the first recommendation section, and links to the existing `/affiliate-disclosure/` page. The general footer disclosure remains accessible.
- **Ibotta remains withheld.** Its [official terms](https://legal.ibotta.com/) restrict personal referrals to people known personally and public posting to refer strangers. Owner action: obtain written website-publisher permission or an applicable commercial agreement before implementing the supplied referral link. No signup bonus or savings promise appears here.
- No Amazon links or Amazon-specific disclosures occur in this article or active generated site/source HTML. Archived retired data was not imported. No TWOPAGES, Cerqular or other unapproved partnership added.
- Link routing is verified, **not actual commission credit**. The owner must confirm current Impact contract status, eligible countries/products, exclusions and payout settings in their account. No purchase was made.
- Optional missing links: verified product/category deep links for nursing bags, footwear, compression socks and hydration/accessories. The approved retailer button works without these. Sleep accessories, bedding, food storage and personal-care recommendations remain future opportunities, not placeholders or new promotions.
- **Affiliate URLs fixed in Task 6: none required.** Existing approved link and disclosure were preserved.

## Calculator results

All required cases passed in unit tests; ten calculation scenarios and five invalid-input scenarios passed in the browser at each of the four widths (**40 calculation and 20 validation scenarios**).

| Shifts / buying / packing | Per shift | Weekly | Monthly average | Annual |
| --- | --- | --- | --- | --- |
| 3 / $18 / $5 | $13 | $39 | $169 | **$2,028** |
| 5 / $20 / $8 | $12 | $60 | $260 | **$3,120** |
| 3 / $5 / $5 | $0 | $0 | $0 | **$0** |
| 3 / $5 / $12 | -$7 | -$21 | -$91 | **-$1,092** |
| 0 / $18 / $5 | $13 cost difference | $0 | $0 | **$0** |
| 3.5 / $18.75 / $5.25 | $13.50 | $47.25 | $204.75 | **$2,457** |

- Both annual spending bars match buying/packing totals and their relative proportions. Equal costs produce equal bars; all-zero totals produce zero-width bars; negative savings are described as extra cost.
- Defaults, reset, immediate number/range updates, keyboard slider arrows/Home/End, Enter without navigation, decimal precision, empty/negative/excessive costs and invalid shifts passed. Maximum positive/negative amounts fit on mobile.
- Bounds remain 0-7 weekly shifts and $0-$200 per shift, up to two decimal places. Invalid input clears stale results and exposes an accessible error. Unit tests reject negative values for every field, nonfinite/wrong types and overprecision.
- The visible explanation retains 52 working weeks/year, monthly averaging and variable actual savings. No guaranteed result or new dependency.

## Checklist results

- Twelve individual items, live count/progress, keyboard Space, native disclosure Enter toggles and reset passed at 320/390/820/1440.
- Partial progress survives refresh. Duplicate/unknown IDs and corrupt saved JSON are safely ignored. Reset removes only this checklist's storage key and preserves unrelated storage.
- Blocked localStorage and quota-error simulations still permit checking/reset for the current visit, with the correct fallback message.
- Calculator resets do not change checklist progress, and checklist resets do not change calculator values.
- Only known checked-item IDs and a schema version are saved locally. No account, email, notes, patient information, date, or other personal field is collected. Checklist code has no network transmission or analytics calls.
- Without JavaScript, native checkboxes/disclosures still work for the visit; unavailable progress/reset controls are hidden. Calculator exposes its explanatory fallback instead of nonfunctional controls.

## Analytics and campaign attribution

- Existing **GA4 G-BBMW70ZFHE** is configured once in the shared template and is also present in the current public article HTML. No new analytics service, duplicate tag, event code or consent change was introduced.
- Five existing analytics regression tests passed: one initializer per generated page, one production config/page-view setup, local/preview exclusion, privacy/opt-out signals respected, existing consent commands preserved without granting consent.
- The production configuration leaves page_view to GA4; local QA sends no production Analytics traffic. Configuration is verified; actual event receipt, property ownership and dashboard reports are **not** verified without authorized account access.
- Outbound affiliate clicks are supported through GA4 enhanced measurement **if enabled** for the stream; this setting is not visible in repository source. Owner action: verify outbound click measurement and confirm the `uniformadvantage.sjv.io` click in Realtime/DebugView after an authorized live check. See [GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061). No extra click handler was added to risk duplicate events.
- No existing custom calculator or checklist event instrumentation was found. Their specific usage/completion is **not currently confirmed tracked**. Any generic automatic form events are not equivalent to verified calculator/checklist events. Owner action: approve narrowly scoped, nonpersonal event instrumentation if these reports are wanted; do not transmit typed dollar amounts, checklist choices or sensitive information unnecessarily.
- Digital-product clicks are not applicable: no product CTA exists in this article.
- Facebook/Pinterest UTM attribution is supported by GA4 campaign parameters, but reporting requires actual correctly tagged visits and account verification. See [Google's campaign URL guidance](https://support.google.com/analytics/answer/10917952). Suggested future campaign values: `utm_source=facebook` or `pinterest`, `utm_medium=social`, `utm_campaign=night_shift_survival`. These belong only on externally shared campaign URLs, not canonical or internal article links. No campaign was launched.
- Owner action: verify this is the intended GA4 property and review the appropriate privacy/consent setup before expanding tracking. No account settings were changed.

## Digital products and email

- Relevant LPN/CNA planner and sample PDFs exist locally, but no completed, approved public purchase/download delivery was verified. No product promotion, fake offer, price, purchase button or download was added.
- Read-only recheck: `/planners/` returns 200 but has placeholder Stripe/KDP anchors; `/shop/` returns 404. Neither was added to the article. Existing product PDF URLs were not established as public delivery endpoints.
- No functional integrated newsletter/signup endpoint was found in source. Public homepage and planner HTML have no signup forms. No external provider account was accessed, so a separately held account cannot be ruled out.
- Future opportunities: finalize an existing relevant LPN planner/sample and a real delivery URL; identify or approve an email service and test consent, confirmation, delivery and unsubscribe before adding a compact promotion/signup.
- Detailed inventory and actions remain in `docs/night-shift-digital-products-and-email-review.md`; this task created no products or subscription systems.

## Content and source accuracy

The complete article was reviewed for grammar, repetition, health claims, relevance and originality. No prose correction or expansion was necessary; the approved practical nurse-aware content remains unchanged. No fabricated nursing experience, personal product testing, prices, testimonials or medical outcomes were introduced. This is an editorial review, not a universal plagiarism-database certification.

All eight source URLs returned 200 and their content was reviewed against the corresponding claims:

- [NIOSH sleep after night shift](https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod9/05.html): sleep after arriving home, protect darkness and household cooperation.
- [NIOSH sleep environment](https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod6/02.html): dark, quiet, cool, comfortable environment.
- [NIOSH days-off schedules](https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod9/06.html): overlapping sleep hours when practical; avoid all-day wakefulness around night blocks.
- [NIOSH caffeine](https://www.cdc.gov/niosh/work-hour-training-for-nurses/longhours/mod6/11.html): typical 5-6-hour half-life and possible effects on subsequent sleep.
- [NIOSH fatigue guidance](https://www.cdc.gov/niosh/bulletin/2020/fatigue-crisis.html): shared responsibility, reporting fatigue, avoiding caffeine at least five hours before bed/longer if sensitive. Its crisis-era context is explicitly identified, not misrepresented as a staffing standard. Web-reader timeout was resolved by a direct successful HTTP retrieval and content check.
- [FDA caffeine guidance](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much): the 400 mg figure is qualified for most adults and is not a goal or universal safe limit; individual circumstances require advice.
- [NHTSA drowsy driving](https://www.nhtsa.gov/risky-driving/drowsy-driving): adequate sleep is essential; caffeine can leave dangerous lapses despite perceived alertness. The article says not to start/resume driving while too sleepy, to stop safely and arrange rest/transport, and does not present calls/music/windows as substitutes for sleep.
- [FoodSafety.gov bag lunches](https://www.foodsafety.gov/keep-food-safe/food-safety-by-events-and-seasons): two cold sources for perishables and refrigeration on arrival where available.

The medical disclaimer remains near the beginning; individual fluid restrictions and compression-sock suitability are appropriately qualified. No unrelated Upside keyword link was reintroduced.

## Performance and accessibility

- Eleventy full build passes. No added framework, runtime library, third-party widget, photo or popup. Calculator plus checklist remain **6,577 bytes of uncompressed JavaScript**, loaded only for this article as modules.
- Fixed the article's image-width overrides that had prevented responsive srcsets. Existing five photographs now offer 480/960/full-size WebP variants with sizes matching their layout. Image processing remains build-time; intrinsic dimensions remain in output, preventing image-induced layout shifts.
- Five smallest variants total **109,160 bytes versus 569,426 bytes** for the former full-size versions: approximately **81% lower photo weight for a 1x small screen selecting the smallest variants**. High-DPR devices appropriately choose larger variants; this is not an 81% guarantee for every device or the entire page.
- Hero stays eager/high-priority; below-fold editorial, Related Reads and footer photos are lazy-loaded. Original full-size sharing photo and all five source photographs are retained unchanged.
- Cold local Chrome checks used 150 ms latency, 1.6 Mbps download and 4x CPU slowdown. One foreground-valid post-optimization sample measured desktop LCP **3.880 s**, mobile LCP **2.400 s**, CLS **0** on both; first-load bodies were about **370 KB / 272 KB** respectively. These are local lab observations, not Lighthouse scores or production Core Web Vitals. Desktop needs further performance attention if reproduced in production.
- A second foreground sample measured desktop LCP **2.316 s**, mobile LCP **1.732 s**, and CLS **0**, with the same transferred body totals. Both runs are retained (`technical-audit.json` and `performance-repeat.json`); the variability is why these samples do not establish production percentile performance.

| Metric | Desktop lab samples | Mobile lab samples | Interpretation |
| --- | --- | --- | --- |
| LCP | 3.880 s / 2.316 s | 2.400 s / 1.732 s | Mobile samples meet the 2.5 s good target; desktop varies across it. Not a field pass certification. |
| CLS during initial load | 0 / 0 | 0 / 0 | No observed initial layout shift. |
| INP | Not field-measured | Not field-measured | Keyboard/input functionality passed, but real-user interaction latency is not established. |

- The existing shared stylesheet is approximately **123 KB uncompressed** and render-blocking. A future separately approved site-wide performance pass should measure delivery compression/caching and CSS coverage before changing it. It was not rewritten or split during this article-only task.
- No browser console exceptions or missing images at any required width. Meaningful images have descriptive alt, controls have accessible labels, numeric fields/ranges are keyboard usable, error/progress announcements are available, and button/checkbox label areas remain usable. Native checkbox marks are 20px, but their associated clickable labels are at least 44px tall.
- Evaluated article text/background pairs passed AA normal/large-text contrast thresholds; the minimum evaluated ratio was approximately **6.38:1**. This limited programmatic/manual check is not a formal whole-site accessibility certification or assistive-technology user study.
- All four viewports have document scrollWidth equal to viewport width and no article element overflow. **Known existing global-header exception at 1440px:** `.header-menu` / `.header-cta` extend roughly 11px outside the right edge, clipping the CTA. No horizontal scrolling results, but this should be corrected in a separately authorized shared-header fix. Tablet/phone menus pass open/Escape-close. No global styling was modified to hide this issue.
- Production field INP, real-user percentiles, public CDN compression/caching, and post-deployment share rendering were not certified. See [Web Vitals measurement guidance](https://web.dev/articles/vitals) for why lab samples are not production field results.

## Responsive screenshots and reproducible evidence

Local preview: [Night Shift article](http://127.0.0.1:8082/2026/06/23/staying-healthy-on-night-shift/).

Full-page screenshots in this worktree:

- [1440px desktop](../output/playwright/night-shift-task6-1440.png)
- [820px tablet](../output/playwright/night-shift-task6-820.png)
- [390px mobile](../output/playwright/night-shift-task6-390.png)
- [320px mobile](../output/playwright/night-shift-task6-320.png)

Opening, calculator, checklist and shopping close-ups also exist at all four widths under `output/playwright/night-shift-task6-{opening,calculator,checklist,shopping}-{width}.png`. Tall mobile full-page captures are assembled from actual viewport captures to avoid Chromium's large-canvas capture artifacts. The desktop full-page export is cropped to the actual 1440px viewport width, excluding the browser's extra off-viewport header capture; the header clipping is explicitly reported above.

Commands run from this review worktree, using the bundled Node executable:

```sh
node node_modules/@11ty/eleventy/cmd.cjs --quiet
node --test scripts/night-shift-savings.test.mjs scripts/night-shift-checklist.test.mjs scripts/night-shift-final.test.mjs scripts/test-analytics.mjs
node output/playwright/check-night-shift-task6.mjs
node output/playwright/audit-night-shift-task6.mjs
git diff --check
```

**28 unit/regression tests passed.** Responsive browser calculations, checklist behaviors, fallback modes, links and screenshots passed at all four widths. Raw evidence: `output/playwright/night-shift-task6-validation.json`, `output/task6/technical-audit.json`, `output/task6/image-variants.json`, `output/task6/build-scope.json`, `output/task6/inbound-links.json`, and `output/task6/product-email-recheck.json`.

## Scope assurance and remaining owner review

The pre-task generated-HTML hash snapshot compared with the final build shows **only this article changed among all 47 HTML pages**; all 46 other HTML files are byte-for-byte identical. The sitemap change is limited to this article's explicit lastmod. Global CSS, approved article CSS, navigation/header/footer markup, article prose, affiliate placements and interactive behavior were preserved.

Remaining review items: shared desktop-header clipping; account-level Impact eligibility/commission credit; Ibotta written public-publisher authorization if desired; optional product deep links; GA4 property/measurement/consent verification and approval for custom interaction events; approved product-delivery/email setup; production field performance and social-cache validation after explicit publishing authorization. There are **no broken article internal links or affiliate destinations requiring replacement** in this pass. The unpublished share-image URL must be included in the later authorized release.

**Nothing has been published or deployed. Wait for final review and explicit business-owner approval.**
