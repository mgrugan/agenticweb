# Dennery AgentNative sanctions screening: OFAC, UK, EU, Canada, UN

dennery.ai AgentNative: screen names against OFAC, UK, EU, Canada, UN sanctions. One-cent x402.

Hosted MCP server `https://agentnative.dennery.ai/mcp/sanctions`, listed in the official MCP registry as `com.cazimedia.agentnative/sanctions-lists-ofac-uk-eu-screening-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`tools.sanctions_lists_ofac_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
