# Task 4: Night Shift Savings Calculator

Completed November 30, 2026. Unpublished review branch only.

## Preliminary Task 3B verification

- Uniform Advantage remains the single retailer affiliate: `https://uniformadvantage.sjv.io/rEyxQd`.
- The original Impact shortlink is unchanged, with `rel="sponsored nofollow noopener"` and `target="_blank"`. Task 3B's redirect check confirmed publisher ID 6872210 and the correct retailer destination; no new affiliate redirect tests or modifications were needed for this calculator task.
- The commission disclosure remains before the bag section and first recommendation. The Shop Night Shift Essentials markup and disclosure were compared against the approved source and are unchanged.
- Ibotta remains withheld. The personal referral's public-site permission was not established; written authorization or an appropriate publisher agreement remains the owner action described in Task 3B.
- No affiliate inventory import, new partner, Amazon link, or Amazon-specific disclosure.

## Implementation

- Added Is Night Shift Eating Your Paycheck? immediately after Eating Healthy Without Spending Your Paycheck, before the caffeine section.
- Added a descriptive link in the existing article index; it now has ten destinations.
- Used the exact requested title and supporting text, existing plum/blush/champagne palette, compact two-column desktop/tablet layout, and stacked phone layout.
- Three labeled sliders and matching editable number inputs: weekly shifts (0–7), buying cost per shift ($0–$200), and packing cost per shift ($0–$200). All accept up to two decimal places. Defaults remain 3, 18, and 5.
- Results update on input: per-shift, weekly, annual, average monthly savings, plus annual purchasing and packing costs. Annual savings is the most prominent result; two labeled horizontal bars compare annual spending.
- Kept negative savings visible and explain that packing costs more in that scenario. Zero annual spending produces zero-length bars rather than invalid percentages.
- Added a native reset control, keyboard-operable sliders, associated labels/hints, explicit invalid-input states, polite screen-reader announcements, visible focus indicators, and no-JavaScript explanatory fallback.
- Invalid, missing, negative input costs, out-of-range values, and excess precision show a field-specific message and suppress stale totals until corrected. Negative savings are valid; negative input costs are not.
- All estimates explicitly assume 52 working weeks per year and US dollars. Monthly savings is annual savings divided by 12. Actual savings vary.
- Calculations run only in the browser. The calculator does not submit or store inputs. No framework, new dependency, external service, or photograph was added. The new article-only module is 4,199 bytes uncompressed.

Integer cents and hundredths of a shift are used before scaling, avoiding early rounding of weekly amounts. Display values use USD currency formatting; tiny negative amounts that round to zero do not display misleading negative-zero totals. Annual and monthly estimates use unrounded intermediate results.

## Internal links

Added the calculator index destination and resource CTA. Moved the existing food section's grocery and meal-prep links into this CTA to avoid repeating them immediately above the tool.

- Grocery savings: `/2026/06/17/ways-to-save-money-on-groceries/`
- Budgeting basics: `/money-side-hustles/#money-basics`
- Meal preparation: `/2026/06/03/5-budget-friendly-meal-prep-ideas-for-nurses/`
- Cashback opportunities: `/2026/06/02/best-cashback-apps-for-nurses-in-2026/`

All destinations and the budgeting fragment were verified before insertion. Final audit checked all 43 unique internal paths/fragments on the rendered article: no broken links or missing anchors. No existing URL was changed or deleted. Affiliate links fixed/added: none.

## Calculation results

Amounts below are displayed USD savings, not promised outcomes.

| Inputs: shifts / buying / packing | Per shift | Per week | Annual | Average monthly |
| --- | --- | --- | --- | --- |
| 3 / 18 / 5 | $13.00 | $39.00 | $2,028.00 | $169.00 |
| 0 / 18 / 5 | $13.00 | $0.00 | $0.00 | $0.00 |
| 3 / 0 / 0 | $0.00 | $0.00 | $0.00 | $0.00 |
| 3 / 5 / 12 | -$7.00 | -$21.00 | -$1,092.00 | -$91.00 |
| 3.5 / 18.75 / 5.25 | $13.50 | $47.25 | $2,457.00 | $204.75 |
| 1.1 / 0.02 / 0.01 | $0.01 | $0.01 | $0.57 | $0.05 |
| 7 / 200 / 0 | $200.00 | $1,400.00 | $72,800.00 | $6,066.67 |
| 7 / 0 / 200 | -$200.00 | -$1,400.00 | -$72,800.00 | -$6,066.67 |

The 1.1-shift case deliberately keeps the unrounded weekly estimate of $0.011 before annualizing to $0.572, then formats the displayed results to cents. At defaults the annual comparison is $2,808 buying versus $780 packing.

## Verification

- Full Eleventy build passed; `git diff --check` passed.
- 14 automated Node tests passed, including equal costs, zero packing cost, fractional averages, cents, maximum bounds, negative savings, negative zero, NaN, infinity, missing/non-numeric values, and excess precision.
- The eight calculation scenarios above passed in Chrome at all four widths: 32 browser calculation checks. The annual bars' relative widths were also checked for every scenario.
- Five invalid-input scenarios passed at each width: 20 browser validation checks. Blank shifts, shifts above seven, costs above $200, negative packing cost, and three-decimal values were rejected without showing stale savings.
- Sliders and number inputs synchronize. Keyboard ArrowRight, Home, and End work; reset returns all controls and results to defaults and clears validation. Enter in a number field does not submit/navigate away.
- The new index link navigates correctly. Existing native index navigation and mobile menu/Escape behavior still work.
- No article horizontal overflow, missing images, JavaScript errors, or duplicate IDs at 320, 390, 820, or 1440 pixels. Maximum positive and negative values fit without calculator overflow. Document scroll width matches each viewport.
- All five editorial photographs, hero styling, Related Reads, affiliate shop section, and commission disclosure are unchanged. No global style, unrelated page, or affiliate configuration changed.
- No-JavaScript test passed: disabled calculator UI remains hidden and an explanatory fallback is visible.
- A pre-existing shared-header element slightly exceeds the 1440px viewport edge. This causes no document horizontal scrolling in these checks and was left unchanged under the article-only scope.

Automated math test command:

```sh
node --test scripts/night-shift-savings.test.mjs
```

Browser evidence is in `output/playwright/night-shift-task4-validation.json`; the responsive QA script and images are local, unpublished artifacts.

## Screenshots and preview

Full article screenshots:

- `output/playwright/night-shift-task4-320.png`
- `output/playwright/night-shift-task4-390.png`
- `output/playwright/night-shift-task4-820.png`
- `output/playwright/night-shift-task4-1440.png`

Calculator detail crops: `output/playwright/night-shift-task4-calculator-{width}.png` at the same four widths.

[Local preview, positioned at the calculator](http://127.0.0.1:8082/2026/06/23/staying-healthy-on-night-shift/#night-savings-heading)

## Files changed

- `src/posts/2026-06-23-staying-healthy-on-night-shift.html`
- `src/assets/css/night-shift.css`
- `src/_includes/layouts/night-shift.njk`
- `src/assets/js/night-shift-savings.js` (new)
- `scripts/night-shift-savings.test.mjs` (new)
- `docs/night-shift-task4-calculator.md` (this report)

No calculator blocker remains. Existing Ibotta authorization and optional product deep links remain the unchanged affiliate follow-ups from Task 3B. No Task 5 work, deployment, publication, or production merge. Await approval.
