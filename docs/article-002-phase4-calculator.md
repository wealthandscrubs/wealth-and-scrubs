# Article 002 - Phase 4 income calculator

Status: completed for local review only. No deployment or production merge.
Date: November 30, 2026.
Branch: `codex/article-002-core-rebuild`.

Preview: http://127.0.0.1:8082/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/#income-calculator

## Implementation

- Placed one calculator after the comparison section and before the clinical opportunity sections. Added an `Income calculator` article-navigation link.
- Five editable, labeled numeric inputs: hourly earnings, weekly paid hours, working weeks, expenses per working week, and tax reserve percentage.
- Defaults: $35, 8 hours, 48 weeks, $15, 25%. Explicitly labeled as illustrative, not typical or guaranteed earnings.
- Six requested currency outputs, with estimated annual net income emphasized. Weekly averages use 52 weeks, not the selected number of working weeks; monthly averages use 12 months.
- Real-time input updates, native keyboard steppers and a native reset button. No server requests, storage, account, external library or new framework.
- Four labeled horizontal bars compare gross income, expenses, reserve and net income. Negative net is labeled `Net loss`; its bar represents the magnitude of the loss, not positive earnings. Exact currency values remain available as text without relying on color or bar length.
- Empty, negative, nonfinite, out-of-range or overprecise inputs show a field-specific error and clear all results and bars. Invalid inputs are not silently converted to zero or clamped.
- Defaults and formulas are restored by reset, including clearing validation errors.
- Native article details remain usable with JavaScript disabled. A manual-calculation fallback appears instead of a dead calculator form.
- Approved burgundy, blush, ivory and typography preserved. New rules are scoped to this article's calculator. No global stylesheet or unrelated page changed.

## Calculation rules

```text
gross = hourly earnings * weekly hours * working weeks
expenses = weekly expenses * working weeks
profit = gross - expenses
reserve = max(profit, 0) * reserve percentage / 100
net = profit - reserve
monthly = net / 12
weekly = net / 52
```

Inputs support up to two decimal places. Calculations retain fractional cents internally and format the final amounts as USD with two decimal places; no early rounding of monthly/weekly results. Small displayed negative zero amounts are normalized to $0.00.

Validation limits: hourly earnings $0-$10,000; paid hours 0-168/week; working weeks 0-52/year; expenses $0-$100,000/working week; reserve 0-100%. These are tool limits, not suggested rates, workloads or expenses.

## Calculation test results

All 11 valid scenarios passed in both the pure calculation function and the browser at each viewport. The expected values were independently calculated in the test script.

| Scenario | Annual gross | Annual expenses | Reserve | Annual net | Monthly net | Weekly net |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Requested defaults | $13,440.00 | $720.00 | $3,180.00 | $9,540.00 | $795.00 | $183.46 |
| Zero hourly earnings; default expenses | $0.00 | $720.00 | $0.00 | -$720.00 | -$60.00 | -$13.85 |
| Zero expenses | $13,440.00 | $0.00 | $3,360.00 | $10,080.00 | $840.00 | $193.85 |
| $1/hour, 1 hour/week, 48 weeks, $20 expenses/week | $48.00 | $960.00 | $0.00 | -$912.00 | -$76.00 | -$17.54 |
| $28.75/hour, 7.5 hours, 46.5 weeks, $12.34 expenses, 22.5% reserve | $10,026.56 | $573.81 | $2,126.87 | $7,325.88 | $610.49 | $140.88 |
| All inputs zero | $0.00 | $0.00 | $0.00 | $0.00 | $0.00 | $0.00 |
| Zero working weeks | $0.00 | $0.00 | $0.00 | $0.00 | $0.00 | $0.00 |
| Zero hours; default expenses | $0.00 | $720.00 | $0.00 | -$720.00 | -$60.00 | -$13.85 |
| 0% reserve | $13,440.00 | $720.00 | $0.00 | $12,720.00 | $1,060.00 | $244.62 |
| 100% reserve | $13,440.00 | $720.00 | $12,720.00 | $0.00 | $0.00 | $0.00 |
| All inputs at maximum | $87,360,000.00 | $5,200,000.00 | $82,160,000.00 | $0.00 | $0.00 | $0.00 |

Additional validation:

- 45 invalid function-input cases rejected: each field checked with negative/out-of-range values, NaN, infinities, strings, missing/null values and excessive decimal precision.
- Browser tests at each width rejected blank, negative, over-limit and three-decimal entries in every field. An overflowing exponent entry was also tested.
- Invalid results show a dash, not NaN, Infinity, stale figures or misleading zero income.
- Reset tested from invalid state using keyboard Enter and Space; defaults and currency results restored.
- Up/down arrow adjustments trigger immediate recalculation. Tab order follows all five inputs, then reset.

## Accessibility and responsive checks

| Width | Document scroll width | Article overflow | Keyboard / reset / anchor | Browser errors |
| --- | ---: | --- | --- | --- |
| 1440px | 1440px | None | Passed | None |
| 820px | 820px | None | Passed | None |
| 390px | 390px | None | Passed | None |
| 320px | 320px | None | Passed | None |

- Each number input has an explicit label and associated hint/error text; validation states use `aria-invalid`.
- Inputs are at least 44px high with 16px text; keyboard focus is visibly outlined.
- Error messages are exposed through a status region. A separate debounced, polite status announcement summarizes valid income updates without moving focus.
- Bar graphics are hidden from assistive technology; their labels, currency values and loss explanation provide the equivalent information.
- Correct single H1, unique IDs and valid article anchors retained.
- Calculator navigation lands below the sticky header. Existing per-diem disclosure keyboard interaction still works.
- All 21 existing distinct rendered-page internal destinations returned local HTTP 200; fragment targets validated. No broken internal links required repair.
- Tested with Chromium/Chrome. Screen-reader semantics and keyboard behavior checked programmatically, but no manual VoiceOver/NVDA session or comprehensive WCAG certification performed.

## Preservation and performance

- Existing Phase 3 draft preserved; recoverable pre-Phase-4 files and built-page hashes saved to `/tmp/ws-article002-phase4-checkpoint/`.
- All 15 opportunity bodies, the comparison table and frontmatter compare unchanged against that checkpoint. Every existing article link retained.
- Uniform Advantage's original URL, disclosure and sponsored attributes preserved. No affiliate link added, replaced or restored.
- No Amazon Associates link, photograph, side hustle finder, extra monetization section or unrelated content added.
- Eleventy build succeeded. Only this article's generated HTML changed; 46 other HTML pages remain byte-identical to the Phase 4 baseline.
- The new JavaScript is article-only, dependency-free and uses no network calls for calculation. Existing static asset passthrough includes it without configuration changes.
- Prior Phase 3 affiliate-permission and externally blocked-link review items remain unchanged; this phase did not revisit or resolve those separate issues.

## Financial estimation disclaimer

The tool explains that its reserve is not actual tax liability and does not calculate withholding, deductions or benefits. It is not an income guarantee or a replacement for professional tax advice. A flat illustrative percentage must not be described as a nurse's actual tax rate.

Official reference reviewed: [IRS estimated taxes](https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes). The IRS bases actual estimates on the taxpayer's broader circumstances; this calculator deliberately does not implement those tax rules. No additional external link was inserted into the article for this phase.

## Files and screenshots

Phase 4 source files:

1. `src/posts/2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html`
2. `src/_includes/layouts/side-hustles.njk`
3. `src/assets/css/side-hustles-guide.css`
4. `src/assets/js/side-hustle-income.js`
5. `docs/article-002-phase4-calculator.md`

Local QA script: `output/playwright/check-side-hustles-phase4.mjs`.
Machine-readable results: `output/playwright/side-hustles-phase4-validation.json`.

Screenshots in `output/playwright/`:

- `side-hustles-phase4-calculator-1440.png`
- `side-hustles-phase4-calculator-820.png`
- `side-hustles-phase4-calculator-390.png`
- `side-hustles-phase4-calculator-320.png`
- `side-hustles-phase4-loss-{width}.png` and `side-hustles-phase4-invalid-{width}.png` at all four widths.

No Phase 4 blocking issue found. Await owner review; do not publish or begin the side hustle finder.
