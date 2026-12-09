# WattFit pilot release checklist

## Before inviting users
- [x] 0.14.8: mobile homepage geometry at 9 widths, 31 passing browser checks, result-first report, no-file path.
- [ ] 0.15: deploy and verify real response headers, PDF import under CSP, SEO metadata and local-only network behavior.
- [ ] Verify every recommended plan against current official supplier terms, including enrollment, charges, caps, time windows, holidays and effective dates. Unknown or conflicting plans remain opt-in.
- [ ] Inspect actual browser captures: home, CSV, PDF, manual, guide, report, comparison, retention and usage at phone and desktop widths. Include real Safari/iOS and Android device checks; Chromium emulation is not equivalent.
- [ ] Test at least three redacted real PDF layouts and one large real CSV; never commit customer data.
- [ ] Check keyboard-only usage and screen reader navigation; do not claim WCAG conformance before audit.

## Pilot: 10–20 volunteers
Ask each participant to start without assistance, find their consumption file or use a bill, explain the recommendation in their own words, compare their existing plan, and report any discrepancy.
Record only voluntarily provided, non-identifying feedback: route, success/failure, time range, reason for stopping, understanding, and suggested improvement. Never request account ID, OTP, raw bills or meter data in a public issue.
Do not collect browser analytics or persist personal consumption without a documented consent and retention design.

## Launch decision
No known severe usability/security defect; independently verified recommended plans; limitations visible; no false claim of complete coverage. IEC automatic retrieval remains blocked on authorization; manual alternatives are acceptable for pilot.
