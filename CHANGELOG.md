# Changelog

## 0.16.6 — Friendlier waiting message
- Use a short coffee-break message at both meter-request handoffs; suggest checking email in about an hour without promising delivery.

## 0.16.5 — Set email delivery expectations
- Clarify that meter export email is not instant; suggest checking in 30–60 minutes and note it may take several hours.
- Show waiting and recovery guidance at the request step and in the tutorial, with browser regression coverage.

## 0.16.4 — Exact-action guide
- Name each guide step after the actual screen, tab or button; quote the full Excel-export line and clarify the expected result after clicking.
- Clarify the email attachment and return to upload. Retain illustrated screens and test all five headings.

## 0.16.3 — Wrong-file recovery
- Explain that a bill, screenshot and meter CSV are different inputs; provide manual alternative before selection.
- Validate filename/type and common binary signatures before parsing; give actionable messages instead of parser errors, preserve retry and reset behavior.
- Add browser regression for JPG, PDF, renamed PDF, malformed CSV and valid retry.

## 0.16.2 — Explain the meter file before requesting it
- Explain the difference between monthly billing totals and time-stamped meter data, with a day/evening example and local privacy reassurance.
- Place the explanation before acquisition steps; remove redundant sidebar wording and test content/order.

## 0.16.1 — Acquisition-first onboarding
- Real pilot feedback: a first-time user could not understand how to obtain the meter file. Put the acquisition steps before upload; explain the IEC Excel wording, email and return path in plain language.
- Preserve a direct upload shortcut and illustrated guide; no external login automation or data collection.
- Add onboarding navigation and screenshot coverage. Re-test with first-time users without assistance.

## 0.16.0 — Seasonal plan comparison
- Compare selected eligible plans across calendar seasons using the same fee/cap/holiday/offer calculations as the total report.
- Explicit coverage, missing seasons and ties; no annualization or seasonal switching recommendation.
- Reconcile season totals to overall totals, including Yellow valuation and introductory offer age.

## 0.15.1 — Focused pilot intake
- Hide deferred PDF intake on public deployments; preserve implementation and loopback-only developer opt-in.
- Two balanced intake choices on desktop and mobile, public-route regression and retained PDF tests.
- Remove PDF real-bill validation from core pilot release gate.

## 0.15.0 — Pilot hardening
- Reconcile security headers and Hebrew PDF extraction with current UI; reject ambiguous PDF amounts, require confirmation.
- Local development uses production security headers for browser regression.
- Add canonical metadata, robots, sitemap, favicon and privacy disclosure.
- Add pilot checklist and browser tests.
- Review official supplier offers; enable published Cellcom day plan and document Pazgas fee discrepancy and Super Power promotion limitations.

## 0.14.8 — Fix mobile homepage grid
- Fix a later brand CSS rule that overrides the single-column responsive homepage grid. Stack hero and estimator at widths up to 900px.
- Keep the savings amount and currency together, preserve useful slider width, and reduce mobile spacing.
- Add actual geometry regression checks at phone, tablet and desktop widths.

## 0.14.7 — Compact mobile intake
- Three compact touch-friendly source choices on narrow screens, stable selection navigation, larger input typography and upload/help targets.
- Browser regression at 320px and 390px. No tariff or privacy changes.

## 0.14.6 — Direct meter-file acquisition
- Provide an explicit no-file path directly below the CSV input, with the existing IEC consumption deep link, guide, concise email instructions and manual fallback.
- Remove the duplicate acquisition CTA from the explanatory sidebar. Close the guide when switching to manual or PDF intake.
- Browser regression checks for link placement, guide opening and fallback.

## 0.14.5 — Editorial usability pass
- Compact tutorial with named steps, one active slide, aligned instructions and illustration, stable navigation above changing content.
- Results-first settings and controlled scroll navigation, flatter consumption layout with contextual section links, clearer provider conditions links and direct access to calculators.
- Remove repetitive introductory blocks, retain all financial assumptions and input flows. Browser checks cover guide height, tab navigation, settings recovery and tools.

## 0.14.4 — Result-first report
- Move comparison settings below the recommendation, collapsed by default, with a concise current selection summary and direct current-plan edit action.
- Preserve editable controls when validation fails while hiding stale calculations.
- Add responsive browser coverage for ordering, editing and recovery.

## 0.14.3 — Stable report navigation
- Preserve viewport position when switching report panels; unify overview shortcut navigation and prevent browser scroll anchoring while viewing the report.
- Add desktop/mobile tests for actual scroll position across all three tabs and both shortcuts.


## 0.14.2 — Unified data entry
- One aligned input surface with mutually exclusive source choices, contextual guidance and responsive layout.
- Hebrew PDF picker and filename, grouped manual fields and full-width form.
- Report-first ordering; new check action and preserved PDF-to-manual flow.
- Browser regression for source selection, direct links and form alignment.

## 0.14.1 — Full personal report layout
- Replace the narrow settings/sidebar workspace with a full-width personal report and grouped settings.
- Larger savings centerpiece with original illustration, before/after net cost and clear points disclaimer.
- Bigger chart and ranked comparison panels, three destination-style navigation controls and consistent content sections.
- Keep existing calculations and import flows. Add responsive browser regression coverage.

## 0.14.0 — Sunlight throughout the product
- Shared tokens and components for data entry, settings, guide, comparison, offers, retention, catalog and household tools.
- Group analytics into readable chart sections, place graphs before advanced insights, align heatmap and chart colors and add a legend.
- Keep approved homepage and external IEC illustrations. No tariff changes.
- Browser regression for shared components.

## 0.13.0 — Sunlight visual identity
- Warm ivory and blue visual system with a single yellow accent, locally hosted Heebo typography, original inline SVG house/meter illustration, and custom entry icons.
- Clearer home headline, calmer estimator, stronger visual hierarchy, consistent dashboard colors.
- Retain all calculation logic, source catalog, privacy model and existing input flows.
- Browser regression checks for local font loading and viewport overflow.

## 0.12.0 — product-first entry and dashboard
- Live initial fixed-plan estimate using existing catalog; provider discovery, three input routes and demonstration entry.
- Hide discovery content after interval results are available; retain existing workspace.
- Actual usage-hour snapshot and ranked savings chart at the top of interval results, with links to the full analysis.
- Estimate transfers directly into manual comparison; loaded workspace takes priority over secondary input routes.
- No new tariff assumptions or fabricated customer metrics.

## 0.11.0 — private PDF text intake
- Bundle pinned PDF.js locally. Read text from bills in the browser with no external upload.
- Suggest only unambiguous candidates, require explicit user verification, route to manual fixed-plan estimate or bill reconciliation.
- Reject oversized documents and do not OCR or infer missing hourly data. Two parser tests and a synthetic PDF browser scenario.

## 0.10.0 — catalog metadata and household utilities
- Canonical versioned tariff records, source review and stable IDs. Correct Pazgas fixed-plan savings to deduct the documented monthly fee.
- Manual bill-discount reconciliation, appliance cost tool and seasonal next-month baseline from complete matching historical months.
- Five new synthetic tests. No invented hourly profiles or undocumented integration.

## 0.9.0 — holiday scenarios, tiered offers and report export
- Civil-date holiday/eve approximation 2024–2026 for documented Bezeq day/night exclusions and optional personal offers. Exact supplier night-boundary conventions remain unverified.
- Introductory months and subsequent rate for personal offers.
- Local comparison CSV export; escape spreadsheet formulas.
- Four synthetic regression tests.

## 0.8.0 — deeper consumption analysis
- Compare complete calendar months year-over-year, identify high-usage days using weekday baselines, estimate typical overnight demand and compare seasons.
- Add energy-conserving time-shift simulation. No new tariff assumptions; holiday exclusions remain unresolved.
- Add four synthetic regression tests for data completeness and scenarios.

## 0.7.0 — manual comparison and catalog provenance
- Add fixed-plan comparison from bill kWh, with explicit annual extrapolation.
- Display source links and review status; unverified plans are opt-in.
- Document authorized IEC data access discovery. No OTP or ID collection.

## 0.6.0 — consumption insights and personal offers
- Surface consumption metrics alongside comparison; add daily and weekday charts and per-observed-day/hour averages.
- Add editable personal offers (fixed, days, or time windows), monthly caps and fees; rank in the same comparison and retention views.
- Personal offers stay in memory and are removed on reset. No tariff catalog updates.

## 0.5.2 — stable guide carousel
- Overlay all slides on one auto-sized grid track, so slide changes do not move the rest of the document.
- Keep navigation above the slide, sticky while scrolling; fixed-width navigation columns.
- Hide inactive slides visually and from focus/accessibility via inert and aria-hidden.

## 0.5.1 — guide action placement
- Place login and direct consumption links alongside their respective instructions, before the illustration.
- Move email search next to the download instruction; remove duplicate top-level direct link.
- Compact guide illustrations and stack action rows on mobile.

## 0.5.0 — editorial utility interface
- Remove marketing hero and repeated card styling; compact file import and workspace layout.
- Semantic plan ranking table with explicit effective discount, savings and current-plan delta.
- Separate plan, retention and usage views; no tariff or parser changes.
- Replace stacked style overrides with a consistent restrained layout.

## 0.4.0 — decision-first UX
- Compact responsive onboarding, collapsed guide and direct IEC link.
- Visible eligibility, clearer data warnings, and input validation.
- Explain effective savings and when staying is preferable; compare alternatives and a custom retention offer.
- Consumption profile, plan counts and accessible controls.
- Synthetic decision and coverage regression tests; no tariff changes.

## 0.3.0 — initial Git import
- Preserve the existing live version: compact upload flow, optional guide carousel, personalized results, filters, graphs, and reset.
- Extract CSS, core parsing/tariff functions, UI logic and guide navigation into separate files.
- Add synthetic regression tests and a dependency-free local development server.
- No tariff changes in this migration.

## Earlier deployed milestones
- 0.2.3: direct IEC link and five-step collapsible visual guide.
- 0.2.1: IEC header detection and missing-time guard.
- 0.2: expanded comparison and consumption charts.
