# Canning Times by Altitude (Canning Tracker)

USDA/NCHFP-tested home-canning times and pressures for 255 foods, adjusted for your altitude.

Hosted MCP server `https://mcp.adelyons.com/canningtimes/mcp`, listed in the official MCP registry as `com.adelyons/canningtimes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find tested canning foods** (`tools.canningtimes_find_canning_foods.search`): Search or list the 255 NCHFP-tested home-canning processes (one per product and style of pack, e.g. 'Pears, hot pack') that the Canning Tracker app ships. Returns each food's exact name for get_canning_time, its category, method (boiling-water bath or pressure canner), whether it is low-acid, the jar sizes with a tested time, and headspace. Use it first when the person names a food loosely ('pears', 'pickled peppers', 'chicken').
