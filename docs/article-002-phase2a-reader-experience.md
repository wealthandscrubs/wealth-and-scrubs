# Article 002: Phase 2A reader-experience review

Status: unpublished local review on `codex/article-002-core-rebuild`. Phase 2 checkpoint: `eae66a8`. No push, merge, publication or deployment performed. Original URL and all frontmatter metadata remain unchanged.

Preview: http://127.0.0.1:8082/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/

## Presentation improvements

- Shortened the introduction to two focused paragraphs plus a brief disclosure/caution note. Preserved audience, role boundaries, quick-start versus business distinction, uncertain earnings and professional limitations.
- Replaced the dense top link cluster with four clear, unframed topic pathways. Each includes its scope and number of opportunities. Comparison, weekend plan, safeguards and FAQs remain directly accessible, with the full 15-link index available in a native disclosure.
- Retained the five-column desktop/tablet comparison. At phone widths it becomes a concise three-column comparison: opportunity, eligibility and income. Brief labels replace awkward word-wrapping; the complete descriptions remain in the detailed sections.
- Added a complementary phone-only expandable comparison for costs and first-payment conditions. It uses two readable columns rather than forcing five columns across a narrow screen. No table requires sideways scrolling.
- Established a consistent opportunity hierarchy: one-sentence overview; visible qualifications, startup costs, schedule flexibility and income potential; a visible first step; then expandable full guidance covering suitability, qualification boundaries, costs/schedule, income/payment, advantages/disadvantages and resources.
- Preserved all original opportunity paragraphs and detail passages, rather than discarding useful information. The short visible overviews summarize the full versions inside the disclosures.
- Used wider desktop editorial rows with a short overview on the left and scannable facts on the right. Open supporting details span the full article width in three comfortable columns, then two on tablets and one on phones. Rows remain unframed, without fifteen decorative cards, shadows or excessive borders.
- Added return-to-comparison and return-to-topic links within each opportunity. Focusable navigation destinations and article-only immediate anchor scrolling prevent collisions between smooth scrolling, keyboard focus and disclosure changes. Global CSS and navigation sources were not changed.
- Retained burgundy, blush, ivory and champagne accents and the existing typefaces. The hero and global header/footer remain unchanged.

## Accessibility and content preservation

The article remains static HTML. Native `details`/`summary` controls work with Enter/Space, mouse and touch, without custom JavaScript. Each opportunity's disclosure has a distinct accessible name that includes the opportunity title. Essential overview, qualification, cost, schedule, income and first-step information is visible without interaction.

All 90 original opportunity passages were checked against the Phase 2 checkpoint: 15 overviews, 15 advantages/disadvantages paragraphs, 15 getting-started/resource passages and 45 qualification/cost/income passages. All remain in the article. Original non-fragment destinations are unchanged. The surrounding safeguards, weekend plan, FAQs and related articles remain available.

The print stylesheet reveals the supporting details, including on a page whose disclosures were never manually opened. Print visibility was checked in Chromium; other browsers may differ in print rendering. Screen-reader-facing table headers, captions, row headers, named disclosures, heading order and focus states remain semantic HTML. Automated and keyboard checks are not a substitute for a dedicated assistive-technology audit.

## Original versus revised side hustle list

No additional recommendations were replaced, reordered or removed in Phase 2A. The Phase 2 proposals remain subject to owner content approval. The mapping is repeated here for convenient review; the detailed reasons and archived reward-game links remain in `docs/article-002-phase2-review.md`.

| Original article | Phase 2 revised draft | Phase 2A |
| --- | --- | --- |
| Per-Diem Nursing | 1. Per-diem nursing and CNA shifts | Unchanged |
| Flu Shot Clinics | 3. Seasonal vaccination and screening clinics | Unchanged |
| Health Screenings | Combined into 3; freed space for 13. Amazon KDP publishing | Unchanged |
| Medical Surveys | 9. Paid healthcare research surveys | Unchanged |
| Affiliate Marketing | 14. Affiliate marketing | Unchanged |
| Blogging | 15. Blogging and content creation | Unchanged |
| Freelance Health Writing | 8. Freelance healthcare writing | Unchanged |
| CPR Instruction | 4. CPR and BLS instruction | Unchanged |
| Medication Management | 2. Private-duty nursing | Unchanged |
| Childcare for Healthcare Workers | 6. Healthcare virtual assistance | Unchanged |
| Pet Sitting | 7. Remote healthcare support | Unchanged |
| Medical Transcription | Removed from main 15; 10. Delivery services added | Unchanged |
| Selling Digital Products | 12. Digital product creation | Unchanged |
| Tutoring Nursing Students | 5. Nursing student tutoring | Unchanged |
| Cashback and Rewards Apps | Savings guidance retained; 11. Online reselling added as an income route | Unchanged |

The unnumbered gaming/rewards promotional block remains absent. No bonuses, income ranges or claims of owner experience were introduced. Amazon KDP remains an educational publishing topic, not Amazon Associates monetization.

## Sources and factual boundaries

This phase changes presentation, not the underlying opportunity research. The complete primary-source ledger is retained in [the Phase 2 report](article-002-phase2-review.md). The following core sources were checked again during Phase 2A to keep the short visible summaries consistent with the full guidance:

| Source | Factual boundary preserved |
| --- | --- |
| [American Heart Association instructor pathway](https://cpr.heart.org/en/resources/aha-instructors/become-an-instructor) | A nursing license/provider card alone does not confer instructor status; training, monitoring and alignment are required. |
| [North Carolina Board of Nursing RN/LPN rules](https://www.ncbon.com/rnlpn-laws-rules) | Directed LPN practice is an explicitly labeled state example, not a national scope determination. |
| [IRS gig economy tax center](https://www.irs.gov/businesses/gig-economy-tax-center) | Side work can create taxable income even without an information return. No individual tax calculation was added. |
| [HHS business-associate guidance](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html) | Healthcare administrative work can carry privacy and contractual responsibilities; contractor and employee arrangements differ. |
| [FTC disclosure guidance](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) | Material connections must be noticeable; recommendations must be truthful. No affiliate implementation was added. |
| [DoorDash requirements](https://dasher.doordash.com/en-us/requirements) | Age, documentation, transport and eligibility depend on applicable platform/location rules. No blanket approval or earnings promise. |
| [BLS medical transcriptionists](https://www.bls.gov/ooh/healthcare/medical-transcriptionists.htm) | Declining employment and typical postsecondary training remain the reason not to present transcription as an automatic quick-start route. |

Other retained official resources include NCSBN, Mayo Clinic, BAYADA, CVS Health, Wyzant, UnitedHealth Group, AMWA, Sermo, eBay, Etsy, KDP, YouTube, IRS self-employment guidance and FTC job-scam guidance. Their URLs and existing qualifications were preserved; this phase does not claim every protected external page passed a fresh direct HTTP test.

New summaries were independently written from the existing guide, not copied from external pages. No external prose, personal nursing story, guaranteed earnings claim or fabricated pay figure was added.

## Future feature placements

- Finder: `data-future-finder-slot` on `#guide-navigation`, before the comparison.
- Income calculator: `data-future-calculator-slot` on `#compare`, defining the comparison-to-opportunities transition as the later integration area.

These are nonvisual integration markers only. There are no unfinished forms, placeholder buttons, calculators, recommendations, product promotions or new libraries.

## Validation

Validation artifacts: `output/playwright/side-hustles-phase2a-validation.json` and `output/playwright/check-side-hustles-phase2a.mjs`.

Checks cover:
- Successful Eleventy build, one H1, 15 unchanged opportunities, 15 desktop comparison rows and 15 complementary cost rows.
- Exact frontmatter preservation and retention of all 90 original opportunity passages.
- Every native opportunity disclosure operated with keyboard at 1440, 820, 390 and 320px.
- Essential facts visible when disclosures are closed; supporting resources visible when opened.
- Comparison column counts, expanded phone cost comparison and all anchor/return links.
- JavaScript-disabled use of an opportunity disclosure and the phone cost comparison.
- Supporting content visible under print media.
- All 19 distinct internal URL/fragment destinations return local HTTP 200 with valid fragment targets.
- No document or visible article-element horizontal overflow in either closed or expanded states at all four widths.
- No page runtime errors, new article images, affiliate tracking links or interactive tool inputs.
- Only Article 002's generated HTML changed; all 46 other existing HTML pages remain byte-identical to the Phase 2A baseline.

Measured default-layout height, including unchanged header/footer and the rest of the guide:

| Width | Phase 2 | Phase 2A | Reduction |
| --- | --- | --- | --- |
| 1440px | 13,389px | 12,780px | 5% |
| 820px | 16,062px | 14,815px | 8% |
| 390px | 25,682px | 19,489px | 24% |
| 320px | 30,120px | 22,743px | 24% |

The purpose is easier access, not simply fewer words: opening a disclosure reveals the preserved full guidance. The desktop improvement is primarily clearer hierarchy and wider expanded reading space rather than a dramatic page-height reduction.

## Screenshots

Full-page screenshots show the default closed state. Expanded digital-product close-ups show how the retained detailed content reads. Close-ups are cropped from fresh viewport renders to avoid sticky-header overlays; widths remain as labeled.

| Width | Full Page | Introduction | Comparison | Per-Diem Section | Digital Products, Expanded |
| --- | --- | --- | --- | --- | --- |
| 1440px | [View](../output/playwright/side-hustles-phase2a-1440.png) | [View](../output/playwright/side-hustles-phase2a-intro-1440.png) | [View](../output/playwright/side-hustles-phase2a-comparison-1440.png) | [View](../output/playwright/side-hustles-phase2a-per-diem-1440.png) | [View](../output/playwright/side-hustles-phase2a-digital-products-expanded-1440.png) |
| 820px | [View](../output/playwright/side-hustles-phase2a-820.png) | [View](../output/playwright/side-hustles-phase2a-intro-820.png) | [View](../output/playwright/side-hustles-phase2a-comparison-820.png) | [View](../output/playwright/side-hustles-phase2a-per-diem-820.png) | [View](../output/playwright/side-hustles-phase2a-digital-products-expanded-820.png) |
| 390px | [View](../output/playwright/side-hustles-phase2a-390.png) | [View](../output/playwright/side-hustles-phase2a-intro-390.png) | [View](../output/playwright/side-hustles-phase2a-comparison-390.png) | [View](../output/playwright/side-hustles-phase2a-per-diem-390.png) | [View](../output/playwright/side-hustles-phase2a-digital-products-expanded-390.png) |
| 320px | [View](../output/playwright/side-hustles-phase2a-320.png) | [View](../output/playwright/side-hustles-phase2a-intro-320.png) | [View](../output/playwright/side-hustles-phase2a-comparison-320.png) | [View](../output/playwright/side-hustles-phase2a-per-diem-320.png) | [View](../output/playwright/side-hustles-phase2a-digital-products-expanded-320.png) |

Additional captures: `side-hustles-phase2a-opening-{width}.png`, `side-hustles-phase2a-digital-products-{width}.png`, and expanded phone cost tables at `side-hustles-phase2a-costs-{390,320}.png`.

## Modified files

1. `src/posts/2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html`: introduction, navigation, responsive comparison markup, summaries, native disclosures and return links.
2. `src/assets/css/side-hustles-guide.css`: scoped editorial layout, responsive tables, hierarchy, focus handling and print disclosure visibility.
3. `src/_includes/layouts/side-hustles.njk`: article stylesheet version updated to `phase2a`; hero content unchanged.
4. `docs/article-002-phase2a-reader-experience.md`: this review report.

Local QA scripts and screenshots remain review artifacts under the ignored `output/playwright/` directory, not published site files. Global CSS, header, footer, other pages and the affiliate inventory are untouched.

## Link review and remaining issues

- Internal links fixed: none were broken. All existing destinations were preserved; new in-page navigation and return targets were verified.
- Affiliate links fixed or added: none. This phase does not monetize the article, restore old gaming offers or add Amazon Associates links. The existing disclosure remains accessible.
- Six external resource pages were protected against direct automated requests in Phase 2: North Carolina BON, BAYADA careers, AHA instructor pathway, AMWA careers, Sermo earning help and Etsy fees. Their status is not described as universally verified. Normal-browser checks remain advisable; the fresh browsing checks above do not establish access for every visitor.
- The pre-existing global desktop header CTA extends slightly past the viewport edge at 1440px. It remains outside this scoped task; Article 002 creates no document horizontal scrolling. No global workaround was introduced for that header issue.
- No manual screen-reader session or cross-browser print certification was performed; native semantics and Chromium keyboard/print checks passed.
- Owner approval is needed for Phase 2A presentation and the still-proposed Phase 2 replacement list before further work. Do not begin monetization or another phase, publish, push or deploy.
