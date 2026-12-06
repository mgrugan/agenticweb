# Product recalls: NHTSA, CPSC and FDA, AgentNative data exchange

Vehicle, consumer product, drug, food and device recalls from NHTSA, CPSC and FDA. Query fee.

Hosted MCP server `https://agentnative.dennery.ai/mcp/recalls`, listed in the official MCP registry as `com.cazimedia.agentnative/product-recalls-nhtsa-cpsc-fda-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find datasets and live feeds** (`shopping.product_recalls_nhts_search_discovered_datasets.search`): Start here. Free. Searches hosted datasets, live feeds, then the wider catalog. Each hit gives queryable, rows, latest_record_date, columns, price (null if no wallet), coverage, route (verified, unverified, failed), publisher_type, licence and a ready mcp_call.
