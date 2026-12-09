# Product & engineering backlog

## Priority 0: calculation trust
- Confirm individual supplier terms, eligibility, caps, fees, effective dates and holiday exclusions against primary sources.
- Version catalog records and preserve source history.
- Verify coverage, duplicate handling and local-time/DST rules on representative sanitized exports.
- Add real-browser integration tests covering upload, filters, guide navigation, keyboard access and mobile layout.
- Show period completeness and clearly distinguish estimated savings from actual bills.

## Priority 1: product
- Better explain why the winning plan wins and when switching is not worthwhile.
- Compare an existing supplier's retention offer.
- Improve accessible chart interaction and mobile readability.
- Add report export without transmitting household data.

## Deferred: PDF bill analysis (after core pilot)
- Decision 2026-12-09: defer further PDF product development and real-bill validation; prioritize the core CSV comparison journey. PDF is hidden in the public UI and disabled in route selection; code and automated tests are retained. Local development can opt in with ?devPdf=1. Re-enable publicly only after real-bill validation and a product review.
- Goal: provide actual bill analysis rather than merely prefill the manual form. Show effective supplier discount and potential incremental savings, distinguishing consumption charges, VAT, fixed fees and credits.
- Before promoting PDF as a mature feature: validate on multiple redacted real Israeli supplier bills; handle ambiguous/multipage/scanned bills safely; verify local-only processing and confirmation; carry validated effective discount into comparison without confusing it with the advertised rate.
- No hourly-plan recommendation from aggregate bill data alone. Treat annual extrapolation as an estimate.
- Resume when real sample bills are available and the core journey has been validated with users.

## Seasonal comparison follow-up
- 0.16.0: calendar-season breakdown, historical coverage and overall-plan comparison; validate with real representative CSV data and review actual rendered mobile/desktop views before declaring mature.
- Future: sensitivity to changed seasonal hourly profiles, seasonal switch constraints, DST-aware completeness and change-point detection. No unverified switching advice.

## Pilot learning: meter file acquisition
- 2026-12-09: first-time user reported that obtaining the file was unclear and asked for a call. Exact point of confusion not yet observed; public site was 0.14.8 at follow-up.
- Response: acquisition-first steps in plain language, explicit IEC Excel/CSV terminology, official link, direct upload bypass and illustrated fallback.
- Acceptance: observe at least 3 new users on their own devices requesting the file, finding the email and importing it without verbal instructions; record friction and waiting separately, no personal data. Authenticated IEC screens were not re-verified in this change.
- Follow-up 0.16.2: explain what the file contains and why it matters before requesting it. Check whether first-time users can explain the difference between a bill and meter readings in their own words.
- Follow-up 0.16.3: a pilot user selected a JPG screenshot of a bill in the meter upload. Explicitly distinguish bill from meter file before upload; reject unsupported file types before parsing, show actionable recovery and test retry. Record whether users choose the correct input without help.
- Follow-up 0.16.4: replace vague guide headings with the actual external screen/control labels, location and expected outcome; explicitly distinguish the export from the invoice. Authenticated screens still need user verification.
- Follow-up 0.16.5: pilot user successfully requested the email but expected instant delivery. Set expectations at the request step and in the guide; suggest checking again in 30–60 minutes without promising delivery by then. Retain the previously documented hours-long delivery possibility and recovery instructions.
- Factory lesson: asynchronous external handoffs require clear expected latency, safe waiting behavior, and recovery guidance at the moment of action.
- Factory lesson: prerequisites are part of the product journey. A visible help link is not proof of task completion. Evaluate external-service handoffs with representative users.

## Architecture
Core functions are separated from DOM interaction, but the static browser scripts still share globals. Keep the no-server-data-processing design until a separately reviewed product need requires a backend.
