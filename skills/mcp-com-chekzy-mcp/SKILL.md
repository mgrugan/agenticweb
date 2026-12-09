# Chekzy

Search official US business and license records. Read-only public data; no auth and no PII.

Hosted MCP server `https://chekzy.com/mcp`, listed in the official MCP registry as `com.chekzy/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_businesses** (`search.mcp_search_businesses.search`): Search Chekzy's registry of US businesses verified from official licensing registries. Returns up to 20 public records with status, source links and last-checked dates.
