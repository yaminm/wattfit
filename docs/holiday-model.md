# Holiday exclusions and tariff assumptions

Reviewed 2026-12-07. Bezeq smart meter agreement (March 2026, p.2, §4.1.2) shows 15% daytime and 20% nighttime exclusions for holidays and eves: https://www.bezeq.co.il/media/PDF/electricity_agreement_smart_meter.pdf . Exact night-boundary settlement rules not confirmed. IEC major holiday categories for TOU: https://ieccontent.iec.co.il/content/tariffs/contentpages/taozb-namuch/ . Calendar sources: https://www.hebcal.com/holidays/2024?i=on , https://www.hebcal.com/holidays/2025?i=on , https://www.hebcal.com/holidays/2026?i=on . The implementation excludes readings on whole civil dates only for Bezeq day/night and opted-in personal offers; dates outside 2024–2026 are flagged. Not a complete settlement model.

Default residential variable rate is 0.6352 NIS/kWh including VAT, effective July 1 2026 per IEC tariff table, used as a constant what-if rate over historical usage, not historical invoice reconstruction. Source: https://iecmedia.iec.co.il/media/foehc2np/n%D7%AA%D7%A2%D7%A8%D7%99%D7%A4%D7%99%D7%9D-%D7%90%D7%97%D7%99%D7%93%D7%99%D7%9D010126.pdf .

Tiered personal offers use the first observed calendar month in the selected period as contract month one; fees and caps apply to observed months. No supplier-specific multi-year automatic rates inferred.
