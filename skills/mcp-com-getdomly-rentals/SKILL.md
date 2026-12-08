# Domly — rentals in Bulgaria

Search long-term rentals in Bulgaria, get rent prices by city and district, contact a local realtor.

Hosted MCP server `https://getdomly.com/mcp`, listed in the official MCP registry as `com.getdomly/rentals`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Cities** (`search.rentals_list_cities.get`): Lists Bulgarian cities covered by Domly with the number of active rental listings and the median monthly rent in EUR. Call this first to get city slugs for the other tools.
