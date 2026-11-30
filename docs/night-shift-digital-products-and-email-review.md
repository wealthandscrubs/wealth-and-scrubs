# Night Shift Task 5: digital product and email recommendations

Reviewed November 30, 2026. Research/report only; no product publishing, checkout, or email service changes.

## Decision for this article

Do not add a digital-product promotion or newsletter form yet. Existing planner files are relevant, but a file in the repository is not a verified public purchase/download destination. No functioning email subscription setup was identified. An empty promotion, placeholder purchase CTA, or unconnected signup form would mislead visitors.

## Existing digital product inventory

| Product/resource | Existing source/artifact | Relevant contents | Availability for this article | Required owner action |
| --- | --- | --- | --- | --- |
| LPN Life Monthly Planner | `products/nurse-life-planner/lpn-monthly-planner.html` and `lpn-monthly-planner-printable.pdf` | Monthly/weekly shift planning, meal/snack fields, shift log, paycheck estimates, overtime/differential tracking, and post-shift reset | Files exist locally; no verified public purchase or download URL. PDF completion/print QA was not certified in this audit. | Approve the final PDF, price or free-download decision, and a real delivery/purchase URL. Then approve a compact article promotion. |
| CNA Life Monthly Planner | `products/nurse-life-planner/cna-monthly-planner.html` and `cna-monthly-planner-printable.pdf` | Role-specific monthly planner with shift/pay/organization pages | Local files exist; no verified public delivery or purchase URL. | Final product review and an owner-approved working delivery URL. |
| Wealth & Scrubs Nurse Life Planner sample pages | `products/nurse-life-planner/sample-pages.html`, `sample-pages.css`, and `wealth-and-scrubs-nurse-life-planner-sample-pages.pdf` | Shift planner/log, pay estimates, overtime/differential pages, post-shift checklist and reflection | Local sample artifact, not currently verified as a public download. | Decide whether to offer the existing sample free; approve its contents and a real download endpoint before linking it. No gated or free offer has been assumed. |
| Weekly timesheet | No separate completed public product found | Shift logs/pay worksheets exist inside the planner sources; these are not automatically a standalone timesheet product | Not available as a verified separate download | Decide whether a standalone timesheet is wanted in a later task. Do not imply it already exists for sale. |
| Meal planning template | Meal/snack spaces exist in the weekly planner source; meal-prep articles also exist | Useful supporting planning content, but no standalone completed template with a delivery URL found | No verified standalone printable | Select an existing approved deliverable or authorize a separate future product task. Existing meal-prep article links remain in the calculator CTA. |
| Budget planner | Product README lists future bill/debt/savings features; current source contains money goals and paycheck worksheets | Some financial-planning content exists, not proof of a finished standalone budget planner | No verified standalone product | Confirm which final artifact is the budget product and supply its approved delivery URL. |

The three PDF files exist (approximately 0.94–1.3 MB each). The `products` folder is not copied to public output by this review branch's Eleventy configuration. No PDF was moved, regenerated, published, or represented as a finished saleable product here.

## Purchase and download verification

Checked the public website read-only:

- [Planner page](https://wealthandscrubs.com/planners/): HTTP 200. Its displayed purchase/subscribe controls point to internal anchors such as `#stripe-pdf-monthly`, `#stripe-print-yearly`, `#stripe-digital-yearly`, and `#amazon-planner`, not verified payment or product destinations. The local source explicitly identifies prices and purchase/subscription links as placeholders. Mailto waitlist links are not automated product delivery or newsletter enrollment.
- [Shop route](https://wealthandscrubs.com/shop/): HTTP 404. It was not added to the Night Shift article.
- Public URL candidates derived from the local PDF paths below all returned 404. These were audit probes, not discovered existing links that the article currently uses:
  - `https://wealthandscrubs.com/products/nurse-life-planner/lpn-monthly-planner-printable.pdf`
  - `https://wealthandscrubs.com/products/nurse-life-planner/cna-monthly-planner-printable.pdf`
  - `https://wealthandscrubs.com/products/nurse-life-planner/wealth-and-scrubs-nurse-life-planner-sample-pages.pdf`

No live transactions, purchases, subscriptions, or emails were submitted. The older shared checkout's planner source was inspected read-only; no unrelated work was overwritten. Its Amazon/KDP-labeled placeholder is not treated as a confirmed purchase or Associates link and was not promoted or imported into the article.

## Recommended future direct-revenue opportunity

First candidate: the existing LPN planner or an owner-approved sample from it. It relates directly to shift organization and money tracking. After the final product and real fulfillment URL are verified, one small text-led promotion near the checklist could replace further promotional expansion, rather than adding multiple product blocks.

Before an approved product promotion is implemented:

1. Confirm the exact final artifact/title and whether it is paid or free; do not reuse placeholder pricing.
2. Verify formatting, page completeness, file opening, and print/download quality in a separate authorized product review.
3. Provide and test the actual purchase or download URL and delivery flow; confirm terms and permissions for any chosen existing fulfillment method.
4. Supply an existing authorized product image only if it adds useful information. No image is required for a compact text-led promotion.
5. Approve the article placement and CTA. Do not publish, create checkout, or launch a service merely because a local PDF exists.

## Email subscription review

- No configured newsletter/email capture form, signup endpoint, embedded subscription widget, or subscriber API integration was found in the review checkout or newer shared source.
- The public homepage and planner page returned no signup forms in their rendered HTML during the audit.
- Privacy-policy references to updates, mailto contact/waitlist links, and planner subscription labels do not establish a functioning email marketing system.
- No existing system could be verified for reuse, so no form, email input, signup button, mailing-list promise, or new email service was added to the article. No third-party mailing-list account dashboard was accessed; an external account may exist outside the repository, but integration was not established.

Future owner action: identify an existing working signup service/URL or explicitly approve choosing one. Approve consent/privacy copy, then verify signup confirmation, delivery and unsubscribe behavior with an authorized test address. Once functional, consider one compact inline signup after Related Reads rather than interrupting the guide or adding another large card. No integration or test subscription was performed in this task.

## Scope and remaining issues

Only the interactive checklist was implemented in the article. Digital products and email remain documented future opportunities; their lack of ready endpoints does not block this checklist or the article review. Existing Related Reads and the grocery/budget/meal-prep/cashback resource links remain intact.

No new product link, affiliate link, purchase button, download, image, signup form, or provider. No unrelated-page changes, Task 6 work, publication, deployment, or production merge.

Local audit evidence: `output/task5/product-email-audit.json` (unpublished).
