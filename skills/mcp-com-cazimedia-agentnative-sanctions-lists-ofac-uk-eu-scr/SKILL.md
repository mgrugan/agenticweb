# Sanctions lists: OFAC SDN, UK, EU and US screening, AgentNative data exchange

Look up names in OFAC SDN, US Consolidated Screening, UK and EU sanctions lists. Query fee.

Hosted MCP server `https://agentnative.dennery.ai/mcp/sanctions`, listed in the official MCP registry as `com.cazimedia.agentnative/sanctions-lists-ofac-uk-eu-screening-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`data.sanctions_lists_ofac_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
