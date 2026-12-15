# Dennery AgentNative SEC EDGAR filings, insider trades, 8-K, CFTC

dennery.ai AgentNative: SEC EDGAR filings, insider trades, 8-K, 13D/13G, XBRL, CFTC. One-cent x402.

Hosted MCP server `https://agentnative.dennery.ai/mcp/sec-filings`, listed in the official MCP registry as `com.cazimedia.agentnative/sec-filings-insider-trades-8k-cftc-treasury-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`tools.sec_filings_insider_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
