# MarketFido

Search SEC disclosures on acquisitions, earnings, leadership and equity financing, with sources.

Hosted MCP server `https://marketfido.com/mcp/`, listed in the official MCP registry as `com.marketfido/marketfido`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_deals** (`search.marketfido_list_deals.get`): Find acquisitions by name, verified ticker/alias or CIK; not all-market search.
- **list_financing_companies** (`search.marketfido_list_financing_companies.get`): Find saved unregistered equity financing mentions by company name, ticker or CIK.
- **list_leadership_companies** (`search.marketfido_list_leadership_companies.get`): Find saved executive/board disclosures by name, verified ticker or CIK. This is a processed subset, not all-market coverage or a current officer roster.
