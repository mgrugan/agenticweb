# com.b2btoolstudio/data-api

Federal contract recompetes, SEC 8-K red-flag alerts, openFDA, CISA KEV/EPSS, CMS NPI & OpenAPI.

Hosted MCP server `https://api.b2btoolstudio.com/mcp`, listed in the official MCP registry as `com.b2btoolstudio/data-api`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **fda_risk_lookup** (`developer.data_api_fda_risk_lookup.search`): Cross-reference openFDA 510(k), PMA, recalls, and ongoing Class I/II enforcement totals for a medtech company or K-number.
- **cisa_kev_priority** (`developer.data_api_cisa_kev_priority.get`): Prioritize CISA Known Exploited Vulnerabilities with ransomware and FIRST EPSS enrichment.
- **usaspending_expiring_contracts** (`developer.data_api_usaspending_expiring_contrac.get`): Find US federal contracts approaching expiration by NAICS code (option-year-aware index when available).
- **recompete_search** (`developer.data_api_recompete_search.search`): Search the option-year-aware Federal Recompete Radar index by NAICS, agency, stage (FINAL_PERIOD, BRIDGED, VEHICLE_SUNSET, OPTION_DECISION), set-aside, and award value.
- **sec_8k_red_flags** (`developer.data_api_sec_8k_red_flags.get`): Search the live cross-company SEC Form 8-K Red-Flag index by item code (e.g. 1.05, 4.01, 4.02, 5.02), severity tier (CRITICAL, HIGH, MEDIUM, LOW), filing date, or issuer name.
