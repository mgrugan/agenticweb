# Pushbuild Data APIs

Search and call 422 official public-data APIs: elections, courts, permits, SEC filings.

Hosted MCP server `https://api.pushbuild.com/mcp`, listed in the official MCP registry as `com.pushbuild/data-apis`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search APIs** (`search.data_apis_search_apis.search`): Find Pushbuild data APIs by keyword (e.g. 'campaign contributions texas', 'restaurant inspections', 'sec 13f'). Returns api ids, what each covers and price per record. Free.
