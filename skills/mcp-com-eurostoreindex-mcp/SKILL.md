# EuroStoreIndex

Query 448K+ European online retail stores across 30 countries by platform, payments, and tech.

Hosted MCP server `https://eurostoreindex.com/mcp`, listed in the official MCP registry as `com.eurostoreindex/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **count_stores** (`tools.mcp_count_stores.get`): Count the live matching segment, including PLATINUM, coverage, a CSV quote and an explorer link.
- **preview_stores** (`tools.mcp_preview_stores.get`): Preview up to ten matching stores. Domains are masked and contacts are never returned.
- **market_share** (`tools.mcp_market_share.get`): Read snapshot GOLD+ counts and shares for detected signals, optionally in one country. Cite the data month; overlapping signals do not sum to 100%.
- **list_values** (`tools.mcp_list_values.get`): List supported filter values (use slug or value) and their snapshot counts.
