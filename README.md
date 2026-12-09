# WattFit Israel

Privacy-first electricity plan comparison for Israeli households. Analyze smart-meter CSV files locally in the browser, compare estimated discounts across electricity suppliers, and understand consumption patterns.

**Live:** https://wattfit-israel.vercel.app/

## Development

Requires Node.js 20+ (no npm dependencies).

```sh
npm test
npm run dev
```

Open http://localhost:3000. Deployment serves the `public/` directory.

PDF intake is deferred and hidden on public deployments. For local development only, open http://localhost:3000/?devPdf=1 to exercise the retained PDF implementation.

## Architecture

- `public/index.html`: Hebrew RTL interface and onboarding guide.
- `public/assets/styles.css`: responsive styling.
- `public/assets/core.js`: pure parsing, tariff eligibility and time-window functions.
- `public/assets/engine.js`: results and interaction UI.
- `public/assets/guide.js`: step-by-step IEC download guide.
- `tests/`: synthetic regression tests; never commit real household data.
- `docs/`: product and technical notes.

The initial import deliberately preserves the existing v0.3.0 production experience, with CSS and scripts extracted into separate files. The engine and UI are still coupled; splitting them further is a follow-up, not an already completed migration.

## Privacy and limitations

CSV data is processed in the browser; no account, backend or database is required. Never commit meter exports, bills, household identifiers, credentials or screenshots containing personal information. The tariff catalog is a partial, manually maintained estimate, not a live verified feed. Discounts apply to the consumption component only; holiday exclusions, meter coverage, DST handling and exact eligibility/fees need further validation. Verify terms with the supplier before switching.

## Deployment

Vercel: Other/static framework, output directory `public`, no build/install required. Connect the existing project to this repository's `main` branch from its Git settings. Avoid creating a duplicate production project.

## Contribution

Use short-lived branches and pull requests, keep calculation changes covered by tests, and record material changes in CHANGELOG.md. Do not put personal data into fixtures.
