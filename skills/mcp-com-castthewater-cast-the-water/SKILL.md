# Cast the Water

Read-only fish stocking, waters and conditions data for US lakes from Cast the Water

Hosted MCP server `https://castthewater.com/mcp`, listed in the official MCP registry as `com.castthewater/cast-the-water`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_waters** (`data.cast_the_water_search_waters.search`): Search public waters by name. Optional two-letter state. Only states open for indexing are returned, each with its castthewater.com page URL. At most 25 hits.
- **search** (`data.cast_the_water_search.search`): Use this when you need to find a public fishing water by name for research or a citation. Optional two-letter state. Only states open for indexing are searched, at most 25 hits, each with its castthewater.com page URL. An empty query returns no results. Call fetch with an id from these results.
