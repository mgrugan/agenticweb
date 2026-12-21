# CompBond US Workers' Comp & Surety Data

Read-only 50-state US workers' comp, surety bond, BLS wage/injury & settlement data (CC BY 4.0)

Hosted MCP server `https://compbond.com/api/mcp`, listed in the official MCP registry as `com.compbond/us-wc-surety`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up US Workers' Comp Class Code** (`data.us_wc_surety_lookup_class_code.search`): Look up any of 70 4-digit US workers' compensation class codes (50 Zenodo core + 20 extended bureau codes, e.g. 5551, 8810, 5213, 5188, 7538, 0913) or search by trade keyword to get 2026 benchmark rates, CA WCIRB / NY NYCIRB / PA PCRB equivalents, split eligibility, and audit traps.
- **Look Up BLS SOII Workplace Injury Rates (2021–2025)** (`data.us_wc_surety_lookup_bls_injury_rate.search`): Look up official U.S. BLS Survey of Occupational Injuries and Illnesses (SOII) 2021–2025 TRC, DART, and DAFW incidence rates per 100 FTE by NAICS code (e.g. '238160', '236') or industry keyword (e.g. 'roofing', 'trucking', 'hospitals').
- **List All 11 CompBond Open Datasets (CC BY 4.0)** (`data.us_wc_surety_list_open_datasets.get`): List all 11 CC BY 4.0 CompBond open reference datasets with Zenodo Concept DOI (10.5281/zenodo.24745495), OpenAPI 3.1 spec URL, Markdown mirror, and direct JSON/CSV download URLs.
