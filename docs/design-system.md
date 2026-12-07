# Sunlight design system

The approved 0.13 identity is retained. Version 0.14 extends it to the entire application.

- Foundations: `public/assets/tokens.css` is the canonical palette, typography, spacing, radius, controls and chart tokens.
- Base/layout: `styles.css` contains existing layouts and external IEC screen illustrations. `identity.css` contains the approved brand and homepage layout.
- Shared components: `components.css` handles inputs, buttons, disclosures, settings, tables, tabs, analysis sections, alerts, charts and responsive states.
- Color: blue is the primary action, warm yellow is a selective emphasis, green means confirmed/positive, amber is caution, red is error. Do not use status colors purely for decoration.
- Analytics: blue sequential scale, zero-height bars for zero data; missing readings must not be fabricated. Keep units and legends visible. Charts and the IEC illustration are distinct; do not recolor the simulated IEC website to match WattFit.
- Structure: semantic HTML, visible labels, keyboard-focus styles, RTL logical properties, local assets, responsive layout. Keep existing IDs and calculations stable.
- New features should reuse these tokens and components instead of inventing another visual language. Add a browser regression for new interactive surfaces.

The 0.14.1 report uses full-width content, compact grouped settings and explicit destination tabs. Keep the large savings amount and actual interval-based charts prominent; do not substitute decorative metrics.
