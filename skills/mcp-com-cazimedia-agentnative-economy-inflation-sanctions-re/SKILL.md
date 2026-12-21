# Dennery AgentNative reference data: SEC, courts, recalls, sanctions, CPI

dennery.ai AgentNative: SEC insider trades, CFTC, Treasury, courts, recalls, sanctions, CPI. x402.

Hosted MCP server `https://agentnative.dennery.ai/mcp/reference-data`, listed in the official MCP registry as `com.cazimedia.agentnative/economy-inflation-sanctions-recalls-courts-data`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`data.economy_inflation_sa_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
- **What changed in a dataset** (`data.economy_inflation_sa_get_dataset_changes.get`): Free. Which datasets were loaded or changed since a time or cursor, oldest first: version, loaded_at, rows before and after, rows added and removed (small datasets), column changes. Counts only, no rows. Pass dataset for one dataset. Follow next_cursor to continue or to poll.
