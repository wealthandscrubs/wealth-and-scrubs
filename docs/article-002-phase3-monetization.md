# Article 002 - Phase 3 monetization and resources

Review date: November 30, 2026. **Local review only; not published.**

Article: 15 Side Hustles Nurses Can Start This Weekend.
Branch: `codex/article-002-core-rebuild`.
Preview: http://127.0.0.1:8082/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/

## What changed

- Added one optional Uniform Advantage retailer recommendation beside the per-diem first steps. No product grid, product photograph, shopping button, prices or offers.
- Added a clear commission disclosure in the introduction, before the first affiliate link. The link itself is labeled affiliate; all other external article links are explicitly described as non-affiliate resources.
- Added official Upwork freelancer setup guidance, Canva licensing guidance, publisher information for Impact/CJ/Awin/Rakuten Advertising, and SBA business planning guidance.
- Added contextual links to the existing burnout and grocery savings articles.
- Preserved all 15 opportunities, 90 original supporting passages, existing links, metadata, URL, approved layout and native expandable details. No new features, images, dependencies or global styling changes.

## 1. Existing affiliate opportunities

Reviewed the review branch's `affiliate-links.csv`, `Affiliate_Database.csv`, `advertiser-directory.csv`, affiliate data/configuration and earlier affiliate reports. Also read the newer owner-supplied inventory in the shared checkout without importing it or its old Amazon records. The two inventories are not identical. Owner-supplied status is evidence of a link on file, not proof of a current private contract.

| Partner | Program | Fit and decision |
| --- | --- | --- |
| Uniform Advantage | Impact | Best confirmed existing fit: optional clinical workwear. Implemented once using the owner-supplied link already authorized for Article 001. |
| Direct Deals | CJ | Tech/software could fit remote work, but no particular necessary product or current program conditions verified. Held; do not imply a software purchase is required. |
| MFI Medical | CJ | Potential instructor equipment only after checking course requirements and a suitable product. Held; do not encourage purchasing equipment an employer supplies. |
| Discount School Supply | CJ | Possible teaching supplies, but weak general fit for adult nursing instruction. Held. |
| DoorDash | Direct Dasher referral | Work is relevant, but driver referral terms prohibit public blog/website placement. Referral withheld; official non-referral requirements remain. |
| Clickworker | Direct referral | General microtasks, not licensed healthcare employment. Public website permission not confirmed; withheld. |
| FoundersCard | Direct member referral | Optional paid membership, not a startup necessity; public promotion permission unconfirmed. Withheld. |
| GasBuddy / Upside | Direct referrals | Potential delivery operating-cost savings, not earned income. No extra referral inserted; public promotion eligibility must be confirmed first. |
| Rakuten Rewards / Ibotta | Direct member referrals | Savings, not side-hustle wages. No referrals added; article already links the separate cashback guide. Public website permission remains unresolved. Rakuten Rewards is not Rakuten Advertising. |
| PayPal | Consumer referral | Not evidence of an approved business-payment affiliate partnership. Not used to recommend collecting freelance payments. |
| SmartCredit and banking/investment referrals | CJ / direct / Impact as recorded | Credit monitoring, investing, crypto, cash advances and borrowing are not prerequisites for these work opportunities. Not inserted. |
| General survey/reward apps | Direct referrals | Not interchangeable with professional healthcare research eligibility; existing Sermo informational resources remain. No competing rewards list added. |
| Gaming, travel and beauty offers | Mixed inventory | Not relevant to getting started with these 15 opportunities. Not imported. |
| Awin advertisers | Directory only | Directory membership or an approval-rate statistic does not prove Wealth & Scrubs has advertiser approval. No new advertiser link added. |
| Rakuten Advertising merchants | No relevant verified owner tracker found | Publisher education added as non-affiliate reading; no merchant approval invented. |

### Owner-supplied candidate destinations checked

These are audit records, **not additions to the article** except Uniform Advantage.

| Candidate URL | Result | Action |
| --- | --- | --- |
| https://uniformadvantage.sjv.io/rEyxQd | Retailer HTTP 200; correct brand and Impact parameters | Retained exact original short URL in the article. |
| https://www.anrdoezrs.net/click-101798953-15734925 | DirectDeals software destination HTTP 200 with CJ event data | Owner should verify contract/product fit before a future recommendation. Merchant redirect also contains awkward extra query separators; no URL reconstruction attempted. |
| https://www.anrdoezrs.net/click-101798953-15891524 | MFI Medical HTTP 200 with CJ event data | Need a relevant instructor product and current advertiser terms. |
| https://www.jdoqocy.com/click-101798953-15733428 | Discount School Supply HTTP 200 with CJ event data | Need genuine adult-instruction use and current advertiser terms. |
| https://drd.sh/qtRsKC5kDiWy7A5V/ | DoorDash destination returned HTTP 403 to automated check | Do not add: public website use prohibited by driver referral terms regardless of HTTP availability. |
| https://clickworker.app/0W19eT | HTTP 200 at short-link landing | Does not prove referral attribution or public promotion permission. Withheld. |
| https://founderscard.com/inquiry_new/FCBROOKE784 | HTTP 200 | Does not prove permission to advertise a member referral publicly. Withheld. |

No authenticated Impact My Brands, CJ, Awin or Rakuten dashboard was accessed. Commission attribution, contract status, permitted media, geography, exclusions and payout eligibility cannot be conclusively tested by following a URL. Owner should confirm the active Uniform Advantage website property and current agreement before eventual publication.

## 2. Affiliate implementation and disclosure

Only one affiliate URL added:

`https://uniformadvantage.sjv.io/rEyxQd`

- Placement: per-diem section, visible without expanding supporting details.
- Anchor: `Browse Uniform Advantage (affiliate link)`.
- Attributes: `rel="sponsored nofollow noopener"`.
- Destination: retailer homepage, correctly described as a retailer link, not a product/category deep link.
- Redirect check reached `www.uniformadvantage.com` with HTTP 200, `irpid=6872210`, a generated `irclickid`, `irgwc=1` and `afsrc=1`.
- Original owner URL preserved verbatim; no new tracking code generated or dynamic click identifier embedded in source.
- Commission disclosure is visible in the introduction before the recommendation. No referral-reward claim, guaranteed savings, personal testing claim or unverified discount.
- Official program page confirms the use of Impact: https://www.uniformadvantage.com/affiliate-program.html

No existing affiliate URL was broken or replaced within this article. No Amazon Associates links were restored. Official KDP publishing help remains informational, without an Associates tag.

## 3. Practical resource coverage for all 15 opportunities

Existing useful resources were retained rather than duplicating a link list below every section.

| Opportunity | Resource available in the article | Phase 3 addition |
| --- | --- | --- |
| Per-diem nursing/CNA | Mayo Clinic careers; NCSBN and state scope guidance | Optional Uniform Advantage link and burnout article |
| Private-duty nursing | BAYADA official nursing careers | Existing resources retained |
| Seasonal clinics | CVS Health careers; local health department advice | Existing resources retained |
| CPR/BLS instruction | American Heart Association instructor pathway | Existing resources retained |
| Nursing tutoring | Wyzant registration guidance; authorized school tutoring | Existing resources retained |
| Healthcare VA | HHS business-associate guidance; direct verified-practice contact | Upwork official freelancer setup; patient-data warning |
| Remote healthcare support | UnitedHealth Group official jobs search | Existing resources retained |
| Healthcare writing | American Medical Writers Association career resources | Existing resources retained |
| Paid healthcare research | Sermo nurse eligibility/earning information | Existing resources retained; no invented Sermo affiliate relationship |
| Delivery | Official non-referral DoorDash requirements | Personal referral deliberately withheld |
| Reselling | eBay seller fees | Existing resources retained |
| Digital products | Etsy fee policy | Canva content licensing guidance |
| KDP publishing | Official publishing introduction and printing costs | Existing non-affiliate resources retained |
| Affiliate marketing | FTC disclosure guidance | Official Impact, CJ, Awin and Rakuten Advertising publisher information |
| Blogging/content creation | YouTube Partner Program overview | Existing resources retained |

SBA business planning added to the weekend action plan. It supports comparing customer needs and startup costs without steering readers toward loans or paid tools. Seven new non-affiliate external destinations in total.

## 4. Internal links

Added:

- `/2026/06/23/how-nurses-can-prevent-burnout/` - recovery and boundaries before extra clinical shifts.
- `/2026/06/17/ways-to-save-money-on-groceries/` - cost reduction when extra work is not practical, in the weekend plan.

No broken internal URLs required replacement. Existing hubs, Night Shift Survival Guide, cashback guide, discounts guide, investing guide and legal links retained. All 21 distinct rendered-page internal destinations returned local HTTP 200 with valid fragments, including navigation/footer. All ten distinct internal article destinations also returned production HTTP 200. No orphan page created.

## 5. Wealth & Scrubs products

Local CNA and LPN monthly planner HTML/PDF files and sample pages exist under `products/nurse-life-planner/`. They are not evidence of a finished, approved public product checkout. No completed RN-specific sale/download artifact was found in the reviewed product files.

Current production checks:

- `/planners/`: HTTP 200, but purchase links are fragment placeholders such as `#stripe-pdf-monthly` and `#amazon-planner`; a mailto waitlist is not fulfillment.
- `/shop/`: HTTP 404.
- Public paths matching the local CNA/LPN printable PDFs: HTTP 404.

No owner-product promotion or placeholder purchase link added. Once finished products and real fulfillment URLs are approved, the best placements are shift/schedule tracking beside per-diem work, income/expense tracking in the weekend plan, and relevant original publishing examples in digital products. Future shift trackers, freelance expense logs and product-launch worksheets require actual finished products first.

## 6. Future Amazon products - owner-supplied links required

No product recommendation or link implemented. Store ID `wealthandscru-20` has not been used to synthesize URLs.

| Potential product | Relevant use | Required owner action |
| --- | --- | --- |
| Basic headset | Approved remote administrative work | Supply current product link; confirm employer compatibility first. |
| Simple document scanner or stand | Reselling records and business paperwork | Verify an actual need before purchase; provide current product link. |
| Postal scale and modest shipping supplies | Online reselling | Supply current links; match package sizes and carrier requirements. |
| Original planner proof / binding supplies | Product development | Confirm printing workflow and provide suitable product links. |
| Basic desk/task lighting | Writing and content workspace | Provide current authorized product link; avoid health/ergonomic benefit claims. |

No prices, sale claims, ratings, product photos or claims of personal testing are proposed without verification.

## 7. Recommended potential new partnerships

These are **application/research opportunities, not existing approvals or article affiliate links**:

- **FreshBooks / PartnerStack:** potentially useful invoicing and bookkeeping for established freelance work. Official program and terms: https://www.freshbooks.com/affiliate-program and https://www.freshbooks.com/policies/affiliate-program . Owner must approve applying, secure acceptance and a permitted website tracking link. Do not recommend a subscription to readers who do not need it.
- **Canva / Canvassador pathway:** potentially relevant to original digital products and content creation. Current official guidance requires individual creators to first become a Canvassador: https://www.canva.com/help/canva-affiliate-marketing-program/ . Owner must review eligibility and apply if suitable; no active partnership assumed. The licensing link added to the article is not monetized.
- **Fiverr affiliates:** lower priority, potentially useful for outsourcing a clearly defined business task rather than purchasing access to work. Official guidance: https://help-partnerships.fiverr.com/hc/en-us/articles/12994470339473-Who-can-become-a-Fiverr-Affiliate and https://help-partnerships.fiverr.com/hc/en-us/articles/12994521796113-Commission-plans . Buyer referrals are not equivalent to earning money as a seller. Owner approval, acceptance and suitable tracking required.

Do not apply or activate these without owner approval. No staffing-platform partnership was assumed; official employment resources remain non-affiliate.

## 8. Verification and unresolved items

- Eleventy build: succeeded, 49 outputs.
- Phase 2A functional pass completed before implementation. Phase 3 reruns the same checks plus affiliate assertions.
- All 15 opportunities, 90 original supporting passages, existing destinations and frontmatter retained.
- Disclosure appears before the first affiliate link; exact owner tracker and sponsored/nofollow attributes checked.
- Native disclosure controls, keyboard index navigation, return links, mobile comparison and print/no-JavaScript access tested at 1440, 820, 390 and 320px.
- Final screenshot document heights: 13,010px (1440), 15,045px (820), 19,934px (390), 23,309px (320). These are long-guide full-page captures; opening and resource close-ups are provided for convenient review.
- Article/document overflow and browser errors checked at all four widths, including every expanded opportunity. Only this article's generated HTML differs; 46 other HTML pages remain byte-identical to the Phase 3 baseline.
- 31 external article URLs checked by HTTP: 19 returned 200; 12 returned 403. No article URL returned 404 or timed out in this pass. A 403 is an unresolved access check, not proof that the resource is deleted.
- Automated access was blocked for NCBON, BAYADA, AHA instructor guidance, HHS, Upwork support, AMWA, Sermo support, Etsy fees, Canva license, FTC disclosure/job scams and BLS. The new Upwork/Canva source content was independently available through web research; still recheck access in an ordinary browser before publication. Full exact URLs and responses are in the link audit JSON.
- Current private affiliate agreement and conversion attribution require owner dashboard review; no test purchase or application submitted.
- Do not use the DoorDash referral on the public site. Official restriction: https://help.doordash.com/en-us/legal/article/dx-referral-terms . Contact DoorDash about a separately authorized publisher relationship if desired.
- Clickworker/FoundersCard/GasBuddy/Upside/Rakuten/Ibotta public referral permissions remain unconfirmed; no direct links added here.
- Inventory-wide issues remain separate: duplicate cross-brand CJ URLs, Coupert/Ubigi destination concerns, empty Swagbucks referral parameter and mislabeled gaming links. This phase does not repair unrelated inventory or pages.
- Pre-existing desktop global header CTA extends slightly beyond its layout bounds; document has no horizontal scrolling. No global styling changed.
- New prose was independently written and reviewed for originality; external materials were used to verify resources and restrictions, not copied into the article.

## 9. Review artifacts and files

Source changed:

- `src/posts/2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html`
- This report: `docs/article-002-phase3-monetization.md`

Local QA artifacts (ignored output directory; no runtime dependency):

- `output/playwright/audit-side-hustles-phase3.mjs`
- `output/playwright/check-side-hustles-phase3.mjs`
- `output/playwright/side-hustles-phase3-link-audit.json`
- `output/playwright/side-hustles-phase3-validation.json`
- `side-hustles-phase3-{1440,820,390,320}.png`: full-page screenshots.
- `side-hustles-phase3-opening-{width}.png`: opening screenshots.
- `side-hustles-phase3-per-diem-{width}.png`: visible affiliate recommendation.
- `side-hustles-phase3-affiliate-marketing-expanded-{width}.png`: publisher resource close-ups.
- Introduction, comparison and digital-product close-ups also captured at each width.

No deployment, production merge, new photography, calculator, finder or unrelated page edits. Await owner review.
