# Black Label Real Estate Website MCP

Search and read public Black Label Real Estate pages with source URLs.

Hosted MCP server `https://blbestate.com/mcp`, listed in the official MCP registry as `com.blbestate/site-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **site_info** (`search.site_mcp_site_info.get`): What Black Label Real Estate (blbestate.com) is, with links to its sitemap, docs, contact and every discovery document.
- **search_pages** (`search.site_mcp_search_pages.search`): Find pages on blbestate.com by words in their URL path (sitemap search). Returns URLs with a match score.
- **estate_stats** (`search.site_mcp_estate_stats.get`): Corpus totals for the public-records API (total_records, live_properties, archived_properties, states, counties, freshness).
- **estate_coverage** (`search.site_mcp_estate_coverage.get`): Per-state county and property counts for the live tier, plus the archived tier.
- **estate_search** (`search.site_mcp_estate_search.search`): Search public property records (preview tier: 25 rows per page). Category, value, date and toggle filters need a location (state, county, city, zip or map bounds).
- **estate_property_audit** (`search.site_mcp_estate_property_audit.get`): Latest dated public-record property audit for a parcel (3-mile context; no appraisal, ARV or profit claim).
