# CarDataSales — Spain DGT & Europe Car Registrations

Daily Spain DGT car registrations, regional EV share, license plates & EU EV benchmarks.

Hosted MCP server `https://cardatasales.com/mcp`, listed in the official MCP registry as `com.cardatasales/spain-dgt`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Spain DGT Registrations Summary** (`tools.spain_dgt_get_spain_registrations_summ.get`): Get an official Spain DGT passenger-car (M1) registrations executive summary for a given month (YYYY-MM) or year (YYYY), optionally filtered by Spanish Autonomous Community (CCAA). Returns total registrations, fuel/powertrain mix (BEV, PHEV, HEV, Petrol, Diesel, Gas), Top 5 brands, Top 5 models, Top 5 pure electric (BEV) models, and sales channel split (Particulares, Empresas, Alquiler).
- **Spain Regional (CCAA) EV Ranking** (`tools.spain_dgt_get_spain_ccaa_electrificati.get`): Rank all 17 Spanish Autonomous Communities (plus Ceuta & Melilla) by 100% electric (BEV) and Zero-Emission (BEV+PHEV) market share, showing each region's current #1 propulsion technology and percentage-point gap for BEV to become the #1 technology.
- **Latest Spain DGT License Plate** (`tools.spain_dgt_get_spain_latest_dgt_plate.get`): Get the latest official Spanish vehicle license plate series and number issued by the DGT (e.g. '7160 NVJ'), date of issue, next upcoming 3-letter series, and recent series timeline.
- **Europe EV Market Comparison (ES/DE/FR/UK)** (`tools.spain_dgt_get_europe_ev_comparison.get`): Compare passenger-car registrations and electric vehicle (BEV & PHEV) market share across Spain (DGT), Germany (KBA), France (PFA), and the United Kingdom (SMMT) for a given year.
