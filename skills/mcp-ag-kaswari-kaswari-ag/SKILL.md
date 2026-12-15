# Kaswari Ag

Kaswari Ag listings, farm comps, and crop envelopes. Public tools omit a key.

Hosted MCP server `https://mcp.kaswari.ag/ag`, listed in the official MCP registry as `ag.kaswari/kaswari-ag`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Public listing search** (`tools.kaswari_ag_kaswari_public_listings_sear.search`): Public listing search. No key. GET /api/v10/kaswari/public/listings/search. q is the substring on title, slug, kind, region, description, and public facets. fts_q is a separate FTS phrase. climate_zone is persist Köppen. soil_texture is a class. has_water_rights is the persist flag. USDA hardiness and a survey product name are not those fields. Several matches stay candidates. No agent PII. 0 outcome units on the public route. Next tool is kaswari_listing_payload.
- **Public listing search** (`tools.kaswari_ag_search_farms.search`): Alias of kaswari_public_listings_search. Same q, fts_q, climate_zone, soil_texture, and has_water_rights. Several matches stay candidates. 0 outcome units on the public route. Next tool is kaswari_listing_payload.
