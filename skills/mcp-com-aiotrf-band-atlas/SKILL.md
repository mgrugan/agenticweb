# Band Atlas

Will a cellular module or IoT device work in a country? Band verdicts with sources.

Hosted MCP server `https://www.aiotrf.com/ai/band-atlas/mcp`, listed in the official MCP registry as `com.aiotrf/band-atlas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find models in Band Atlas** (`tools.band_atlas_search_models.search`): Search the Band Atlas library (cellular modules, routers, trackers, watches) by name, vendor or category; returns ids to use with check_compatibility.
