# PowderOwl

Snow forecasts for 4,300 ski areas: six weather models blended at base, mid-mountain and summit.

Hosted MCP server `https://powderowl.com/mcp`, listed in the official MCP registry as `com.powderowl/powderowl`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a ski area** (`travel.powderowl_find_ski_area.search`): Searches PowderOwl's ~4,300 ski areas worldwide by name. Returns the best matches with id, name, region, country, base and summit elevation, lift count and forecast page link, plus the matching ski region (with its number of ski areas) when the query names a region, state or country.
