# Koskamo

Discover MCP servers and packages with cited capabilities, provenance, and reference facts.

Hosted MCP server `https://koskamo.com/api/mcp`, listed in the official MCP registry as `com.koskamo/koskamo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Retrieve cited passages** (`tools.koskamo_koskamo_search_passages.search`): Search Koskamo datasets for candidate passages with source citations and document versions. Similarity scores rank matches and do not measure factual confidence.
- **List public datasets** (`tools.koskamo_koskamo_list_datasets.get`): List a page of public Koskamo datasets with continuation metadata.
- **Find an MCP server** (`tools.koskamo_koskamo_search_mcp_servers.search`): Find remote MCP servers and local MCP packages. Filter by vendor/community publisher, transport, capabilities, and sign-in. Live-check and source-verification states are returned independently.
- **Follow MCP directory changes** (`tools.koskamo_koskamo_list_mcp_directory_c.get`): Read the public change feed of the MCP directory, oldest first: listings updated or removed and issues reported, acknowledged, fixed, declined, reopened or closed. Events carry ids, statuses and counts only. Pass after with the previous next_cursor to continue; optionally filter by server_id.
- **Inspect structured reference schemas** (`tools.koskamo_koskamo_get_reference_schema.get`): Read supported reference datasets, fixed columns, operators and limits. No inputs, writes or charges. Stored schemas do not establish source freshness or independent factual verification.
