# DataMint

Read-only open data: free search and preview; paid query and file download via x402 (USDC on Base).

Hosted MCP server `https://datamint.cloud/mcp`, listed in the official MCP registry as `cloud.datamint/datamint`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search datasets** (`search.datamint_search_datasets.search`): Find datasets by keywords, country and category. Deterministic keyword matching over dataset metadata; best match first. Free.
- **List categories** (`search.datamint_list_categories.get`): List the dataset categories and countries in the catalog, with the number of datasets in each. Use the values as search_datasets filters. Free.
