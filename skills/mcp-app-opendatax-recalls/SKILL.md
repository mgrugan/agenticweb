# openDataX Recalls

Search official product safety recalls from the US, Canada, and UK. Read-only, no key needed.

Hosted MCP server `https://api.opendatax.app/mcp`, listed in the official MCP registry as `app.opendatax/recalls`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_recalls** (`shopping.recalls_search_recalls.search`): Keyword search over published recall notices. Optional country_code (US default, UK maps to GB, CA, ALL), agency_code, listing-date range, limit (max 20) and offset (max 100).
- **list_recent_recalls** (`shopping.recalls_list_recent_recalls.get`): List recent published recall notices by listing date. Optional country_code and agency_code; limit max 20, offset max 100.
