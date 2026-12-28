# Granary Data

Granary Data catalog: joined public-records datasets and priced joins. Free read-only tools.

Hosted MCP server `https://granary-mcp.jzeichner.workers.dev/mcp`, listed in the official MCP registry as `app.classactionhero/granary`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Granary catalog** (`shopping.granary_search_catalog.search`): Search the Granary Data catalog of joined public-records datasets (314 entries: flagship products, priced joins, and datasets) by keyword. Matches name, summary, family, sources, and id. Optional family and tier filters narrow the results. Each result carries its price state: what is free, what is paid, the price or per-segment prices where set. Example: {"query": "lobbying", "limit": 5}.
- **Get one Granary catalog entry** (`shopping.granary_get_join.get`): Get one Granary catalog entry by its id, with full detail: segment prices, sources, provenance, caveat, prohibited uses, readiness, refresh cadence, grade band, and the before/after join description. Use for questions about one specific priced join, flagship product, or dataset. Example: {"id": "flagship-exclusion-screening"} (use an id returned by search_catalog).
- **List Granary catalog families and tiers** (`shopping.granary_list_categories.get`): List the Granary catalog's families with entry counts, plus tier counts (flagship, join, dataset) and the total entry count. Use to learn what the catalog covers before searching, and to get the exact family names accepted by the search_catalog family filter. Example: {}.
