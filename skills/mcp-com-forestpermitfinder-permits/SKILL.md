# Forest Permit Finder

US national forest Christmas tree and firewood permit prices, dates and rules for 41 forests.

Hosted MCP server `https://forestpermitfinder.com/mcp`, listed in the official MCP registry as `com.forestpermitfinder/permits`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_forests** (`tools.permits_list_forests.get`): List the national forests covered (slug, name, state) with a one-line status for each permit type: price, status, sold-out notes and last-reviewed date. Optional filter: state (2-letter code or name).
- **search_permits** (`tools.permits_search_permits.search`): Keyword search across permit records (forest, state, rules, dates, notes). Optional filters: type ('tree' or 'firewood'), state, limit.
