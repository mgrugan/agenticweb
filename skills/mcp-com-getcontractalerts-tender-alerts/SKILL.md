# Get Contract Alerts

Free US federal, state, county and city contract search; UK and European tenders. Optional alerts.

Hosted MCP server `https://getcontractalerts.com/mcp`, listed in the official MCP registry as `com.getcontractalerts/tender-alerts`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public tenders** (`search.tender_alerts_search_tenders.search`): Search US federal, state, county and city contracts, plus UK and European tenders from national, regional and local buyers for free by work, country or procurement category. No account required. Returns titles, buyers, countries, estimated contract values, deadlines and original notice links. Confirmed deadlines must be more than three days away; an earlier deadline_after does not relax this limit. Notices with no stated deadline are labelled deadline_unknown and included unless include_unknown_deadline is false. English queries can match other languages through CPV categories.
- **Get market coverage** (`search.tender_alerts_get_market_coverage.get`): Check geographic coverage and buyer levels for US federal, state, county and city contracts, plus UK and European tenders from national, regional and local buyers, with open notice counts and data freshness. No account required.
- **Get procurement statistics** (`search.tender_alerts_get_procurement_statistics.get`): Open tender counts, new notices by publication date, daily trends, category breakdowns and median published values by original currency. Reads accepted daily aggregates. Returns snapshot date, publication status, count definitions and source links. Categories use two-digit CPV divisions or US NAICS sectors. Counts below five are withheld.
- **List supported countries** (`search.tender_alerts_list_supported_countries.get`): List the UK, European and US federal markets Get Contract Alerts covers, with a page for each describing its public tender sources.
