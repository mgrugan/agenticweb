# AgentNative data exchange: SEC filings, courts, recalls, sanctions, CPI

Query fee data: SEC insider trades, 8-K, CFTC, Treasury auctions, courts, recalls, sanctions, CPI.

Hosted MCP server `https://agentnative.dennery.ai/mcp/reference-data`, listed in the official MCP registry as `com.cazimedia.agentnative/economy-inflation-sanctions-recalls-courts-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`data.economy_inflation_sa_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
