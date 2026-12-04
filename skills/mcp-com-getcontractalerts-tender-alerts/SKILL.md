# Get Contract Alerts

Search UK, European and US federal contracts. Request email alerts; connect Slack in your account.

Hosted MCP server `https://getcontractalerts.com/mcp`, listed in the official MCP registry as `com.getcontractalerts/tender-alerts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get market coverage** (`search.tender_alerts_get_market_coverage.get`): Which UK, European and US federal & state public procurement sources are searchable, how many open notices each currently has, and when the data was last updated.
- **Get procurement statistics** (`search.tender_alerts_get_procurement_statistics.get`): Open tender counts, new notices by publication date, daily trends, category breakdowns and median published values by original currency. Reads accepted daily aggregates. Returns snapshot date, publication status, count definitions and source links. Categories use two-digit CPV divisions or US NAICS sectors. Counts below five are withheld.
- **List supported countries** (`search.tender_alerts_list_supported_countries.get`): List the UK, European and US federal & state markets Get Contract Alerts covers, with a page for each describing its public tender sources.
