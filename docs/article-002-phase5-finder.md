# Article 002 - Phase 5 Side Hustle Finder

Review date: December 1, 2026. Local review only; no publishing or deployment.
Branch: `codex/article-002-core-rebuild`.

Development-branch push is authorized for independent GitHub review, not production publication. Phases 3 and 4 are checkpointed separately so the Phase 5 commit can be reviewed without changing those approved implementations.

Committed screenshots and test evidence: [Phase 5 review artifacts](reviews/article-002-phase5/README.md).

Preview: http://127.0.0.1:8082/2026/06/02/15-side-hustles-nurses-can-start-this-weekend/#side-hustle-finder

## Implementation

- Added one article-specific finder between the article index and the comparison table, with a direct index link.
- Included all five requested selection groups, using native labeled selects and every requested option. No professional background is preselected. Results appear only after all five groups have a selection.
- Added an optional current CPR/BLS instructor-authorization confirmation. This is necessary because none of the requested background choices establishes instructor credentials; selecting RN alone never unlocks CPR teaching.
- Results automatically update, with up to three routes from the existing 15 opportunities. No earnings amounts, compatibility percentages or promises of acceptance.
- Each result includes the real opportunity name, an explanation and a descriptive article-section link. Startup requirements, qualifications, income type and important considerations are in native expandable details, keeping the initial shortlist compact.
- Result labels explicitly distinguish `Required qualifications` from `Startup planning` and `Important considerations`. The visible disclaimer distinguishes budget/time planning preferences from formal job requirements.
- Results use unframed editorial rows, not a grid of decorative cards. Existing fonts and burgundy/blush/ivory/champagne tokens retained. No photography or global styling changes.
- Reset clears all selections, instructor confirmation, results and no-match state.
- No-match results do not silently broaden licensing, budget, time, environment or goal selections. They link to the existing weekend action plan and full comparison instead.
- JavaScript-disabled visitors receive the comparison link rather than nonfunctional controls.

## Matching criteria

The finder is a transparent editorial screening tool, not an employment eligibility determination or validated financial model.

Hard filters are applied before ranking:

1. Reported background must be compatible with the route.
2. Home/in-person preference must be supported; Either allows both.
3. Selected budget band must meet the route's conservative planning band.
4. Available time band must meet its conservative planning band.
5. The route must fit the selected financial goal.
6. CPR/BLS instruction also requires explicit confirmation of current instructor/provider authorization.

The budget/time bands below are **editorial assumptions, not verified prices or universal employer minimums**. They assume existing essential equipment, internet, transport and relevant current credentials. The visible budget note explains these limitations; each result identifies actual expenses and qualifications to verify. A selected budget band does not prove that a particular employer, course or selling platform will fit it.

| Route | Background filter | Setting | Minimum planning budget | Minimum weekly time band | Goals |
| --- | --- | --- | --- | --- | --- |
| Per-diem nursing/CNA shifts | CNA, LPN/LVN, RN | In person | Under $100 | 5-10 hours | Quick, flexible |
| Private-duty nursing | LPN/LVN, RN | In person | Under $100 | 10-20 hours | Quick, flexible |
| Seasonal clinics | LPN/LVN, RN | In person | Under $100 | 5-10 hours | Quick, flexible |
| CPR/BLS instruction | Any background with instructor confirmation | In person | Over $500 | 5-10 hours | Flexible, business |
| Nursing tutoring | CNA, LPN/LVN, RN, student | Home or in person | Under $100 | Under 5 hours | Quick, flexible, business |
| Healthcare VA | Any | Home | Under $100 | 10-20 hours | Flexible, business |
| Remote healthcare support | Any; nonclinical suggestions only | Home | Under $100 | 10-20 hours | Flexible |
| Healthcare writing | Any with demonstrated writing skills | Home | No new startup budget | 5-10 hours | Flexible, business |
| Paid healthcare research | RN only in this conservative finder | Home | No new startup budget | Under 5 hours | Flexible only |
| Delivery | Any meeting platform requirements | In person | Under $100 | Under 5 hours | Quick, flexible |
| Online reselling | Any eligible seller | Home or in person | Under $100 | Under 5 hours | Quick, flexible, business |
| Digital products | Any with content rights/skills | Home | No new startup budget | 5-10 hours | Business, scalable |
| KDP publishing | Any eligible publisher | Home | Under $100 | 10-20 hours | Business, scalable |
| Affiliate marketing | Any; approval required before promotion | Home | No new startup budget | 5-10 hours | Business, scalable |
| Blogging/content creation | Any | Home | No new startup budget | 5-10 hours | Business, scalable |

Specific safeguards:

- CNA per-diem results explicitly mean CNA assignments only, not licensed nursing duties.
- CNA/student tutoring means demonstrable peer or prerequisite subject knowledge, not licensed nursing instruction. Other/nonclinical backgrounds are not automatically treated as nursing tutors.
- Students/other backgrounds never receive per-diem nursing/CNA assignments based solely on student status; students with separate CNA authorization should use the background representing that qualification.
- Private-duty nursing and clinical clinic assignments never appear for CNA/student/other selections.
- Remote-support suggestions for every background are explicitly nonclinical. The finder does not infer authorization for telephone triage or clinical advice.
- Healthcare research is limited to RN backgrounds because the linked Sermo nurse information explicitly addresses registered nurses. This is conservative filtering, not a statement that every other panel rejects LPNs/CNAs. Platform/country/specialty/study eligibility remains necessary. Research is excluded from the quick-income goal because invitations are unreliable.
- CPR instruction never appears without the additional instructor confirmation, regardless of background or budget. That self-report is not independent credential verification.
- No-budget business options are initial drafting/testing/content-building routes using existing tools, not promises of free storefronts, approvals or immediate revenue. Affiliate links still require actual approval before use.
- Home-based reselling requires a workable dispatch/pickup arrangement; it does not assume a reader can travel while choosing home-only work.
- Selected weekly bands are not a promise that a particular shift/course/client will fit. The full assignment, preparation, setup, training and recovery must be checked.

### Ranking after filtering

Each eligible route has an internal editorial priority for the chosen goal; these priorities are not displayed as compatibility scores. Clinical employment receives a small relevant-background preference; tutoring receives a subject-background preference. Ties retain article order. Larger budgets/hours expand eligibility but do not create earnings claims or push readers to spend more.

| Route | Quick priority | Flexible priority | Business priority | Scalable priority |
| --- | ---: | ---: | ---: | ---: |
| Per-diem | 12 | 7 | - | - |
| Private-duty | 9 | 8 | - | - |
| Clinics | 10 | 6 | - | - |
| CPR instruction | - | 12 | 12 | - |
| Tutoring | 8 | 11 | 6 | - |
| Healthcare VA | - | 10 | 9 | - |
| Remote support | - | 9 | - | - |
| Writing | - | 10 | 8 | - |
| Research | - | 5 | - | - |
| Delivery | 7 | 8 | - | - |
| Reselling | 6 | 7 | 7 | - |
| Digital products | - | - | 11 | 12 |
| KDP | - | - | 9 | 11 |
| Affiliate marketing | - | - | 7 | 9 |
| Content creation | - | - | 10 | 10 |

Clinical bonus: +2 for eligible per-diem/private-duty/clinic routes. Tutoring bonus: +1 for the permitted subject backgrounds. Other routes have no qualification bonus. No result is selected because it has an affiliate relationship.

## Authoritative qualification references

New tool copy was independently written; no source article text or organization copied. The existing approved article remains the primary content reference.

- [NCSBN scope decision framework](https://www.ncsbn.org/nursing-regulation/practice/decision-making-framework.page): licensure alone is not a complete assessment of permitted activity; education, competence and jurisdiction matter.
- [AHA instructor pathway](https://cpr.heart.org/en/resources/aha-instructors/become-an-instructor): provider credentials, instructor training/monitoring and training-center alignment; a nursing license does not establish instructor status.
- [Sermo nurse research information](https://www.sermo.com/membership/surveys/nurses/): RN-focused public eligibility information. No advertised income figures or personal testimonials copied into the finder.

These references were reviewed during development. No new external/affiliate links were inserted into the finder.

## Testing and preservation

QA script: `output/playwright/check-side-hustles-phase5.mjs`.
Machine-readable results: `output/playwright/side-hustles-phase5-validation.json`.

Portable independent logic/regression check: `node scripts/check-side-hustle-finder.mjs` after installing the repository's existing dependencies. This needs no localhost preview, browser package, external service or temporary checkpoint directory. Committed browser test results and screenshots are in the review-artifacts directory linked above; the local browser harness additionally checks preserved source snapshots and layouts in this development environment.

Test coverage:

- All 1,920 combinations: five backgrounds x three environments x four budgets x four time bands x four goals x instructor confirmation on/off.
- 1,444 combinations return one to three routes; 476 correctly return the no-match alternative rather than weakening the constraints.
- Maximum three unique results, all required information present, compatibility gates satisfied and every result tied to an existing article anchor.
- All 15 routes reachable; no dead profile hidden permanently by ranking.
- Entire matrix also exercised through the rendered browser form on desktop, comparing the actual displayed result IDs with expected results.
- All four sizes checked with examples covering every route; expandable qualifications, no-match state, reset and result links included.
- Named expected examples: RN/in-person/under-$100/10-20-hours/quick returns per-diem, clinics and private-duty; CNA under the same constraints returns per-diem CNA work, tutoring and delivery. RN/home/no-budget/under-5/flexible returns research. Student/in-person/no-budget/under-5/quick returns no match. Confirmed instructor/other/in-person/high-budget/business can return CPR instruction.
- Incomplete/invalid selections do not generate recommendations.
- Keyboard type-ahead on native select, Tab order, visible focus, Space on instructor confirmation, Enter/Space reset and Enter on result links tested.
- Every select has an explicit label and at least 44px control height. Results use semantic headings/list/details and a separate debounced status announcement without moving focus.
- Each expandable requirements summary includes its opportunity name for assistive technology, avoiding three indistinguishable tab targets.
- No finder response-data requests triggered by selection/reset/detail interactions in local testing; no finder local/session storage. Chrome re-requested the site's existing static favicon during fragment navigation, with no form data. No fetch, analytics, beacon or form-submission code in the finder. Existing global site analytics were not modified; the privacy statement is specifically about finder responses, not a claim that the whole production site has no analytics.
- Calculator markup and JavaScript compare byte-for-byte unchanged against the Phase 5 checkpoint. Browser regression checks cover default results, a negative-income case, reset and unchanged values when using the finder.
- Every approved opportunity body, intro/disclosure, comparison table, safeguards, action plan, FAQ and Related Reads content preserved against the checkpoint. Frontmatter unchanged.
- All existing internal links retained; rendered-page links and fragment targets checked. Uniform Advantage implementation unchanged. No Amazon affiliate links restored.
- Build and HTML hash comparison ensure no unrelated generated HTML pages changed.

Final responsive results:

| Width | Document scroll width | Article overflow | Keyboard, reset and anchors | Calculator regression | Browser errors |
| --- | ---: | --- | --- | --- | --- |
| 1440px | 1440px | None | Passed | Passed | None |
| 820px | 820px | None | Passed | Passed | None |
| 390px | 390px | None | Passed | Passed | None |
| 320px | 320px | None | Passed | Passed | None |

Eleventy built successfully: 49 outputs. Only this article's generated HTML changed; the other 46 HTML pages remained byte-identical to the Phase 5 baseline. All 21 distinct rendered-page internal destinations returned local HTTP 200 with valid fragment targets; every generated recommendation target was also checked. No broken internal URL needed replacement, and no affiliate URL was changed. Previous phase drafts were preserved in place, with pre-Phase-5 source backups and page hashes saved to `/tmp/ws-article002-phase5-checkpoint/`.

## Review artifacts

At 1440, 820, 390 and 320px, `output/playwright/` contains:

- `side-hustles-phase5-finder-{width}.png`: complete finder with three recommendations.
- `side-hustles-phase5-recommendations-{width}.png`: result close-up with the first requirements panel expanded.
- `side-hustles-phase5-no-match-{width}.png`: realistic no-match example and alternative links.

## Modified files

1. `src/posts/2026-06-02-15-side-hustles-nurses-can-start-this-weekend.html` - finder markup, navigation link and retirement of the nonvisual future-finder marker.
2. `src/_includes/layouts/side-hustles.njk` - article-only module and stylesheet version update; approved calculator script reference retained.
3. `src/assets/css/side-hustles-guide.css` - finder-specific styling only; existing calculator styles preserved.
4. `src/assets/js/side-hustle-finder.js` - deterministic profiles, qualification filters, ranking and local rendering.
5. `scripts/check-side-hustle-finder.mjs` - portable exhaustive matching and calculator regression checks.
6. This report and `docs/reviews/article-002-phase5/` - committed screenshots and machine-readable browser test results.

Local ignored-output QA script, validation JSON and screenshots are review artifacts, not runtime dependencies.

## Approval and limitations

- Owner should review the conservative budget/time/goal screening bands and the extra instructor-authorization confirmation before publication. These are transparent editorial judgments, not verified employment or startup-cost guarantees.
- A finder cannot verify current licensure, course authorization, individual scope, vacancy requirements, actual startup costs or available study invitations. Results explicitly require those checks.
- Native select popup arrow behavior varies by OS/browser; automated keyboard selection verified using native type-ahead. No manual VoiceOver/NVDA session or full WCAG certification performed.
- Existing Phase 3 affiliate permissions/external-site access review items remain separate and unchanged.
- The pre-existing global desktop header CTA slightly overhangs its layout bounds. No horizontal document scrolling results; global header styling is outside this phase and has not been changed.
- No new photography, affiliate partnership, Amazon tracking link, calculator changes or unrelated page edits. No publication or deployment. Stop after Phase 5 and await owner review.
