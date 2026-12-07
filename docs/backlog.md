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

## Architecture
Core functions are separated from DOM interaction, but the static browser scripts still share globals. Keep the no-server-data-processing design until a separately reviewed product need requires a backend.
