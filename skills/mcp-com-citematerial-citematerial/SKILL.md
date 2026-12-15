# CiteMaterial

Industrial raw-material intelligence: 25 tools — scenarios, BOM exposure, as-of, forecast ledger

Hosted MCP server `https://citematerial.com/mcp`, listed in the official MCP registry as `com.citematerial/citematerial`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_materials** (`travel.citematerial_list_materials.get`): List physical materials tracked by CiteMaterial with verified observation counts, entity coverage, disruption counts, and latest benchmark prices. Served from the static /api/v1/materials.json artefact. Results are paginated: pass the returned nextCursor as cursor to fetch the next page.
- **list_disruptions** (`travel.citematerial_list_disruptions.get`): Retrieve verified supply disruptions from the static /api/v1/disruptions.json artefact. Unverified automated detection signals are excluded unless include_unverified is true. Results are paginated and returned as summary records by default; pass detail="full" for complete dossiers (impact assessments, lifecycle history).
- **get_health** (`travel.citematerial_get_health.get`): Return the CiteMaterial dataset health artefact (/api/v1/health.json): dataset version, pipeline counts, and source freshness summary. Reduced remote equivalent of the local get_source_freshness tool (no live review-queue or conflict counts).
- **search_entities** (`travel.citematerial_search_entities.search`): Search normalized industrial companies and production facilities from the static /api/v1/companies.json and /api/v1/facilities.json artefacts, with optional material, country, and facility-status filters. Results are paginated per list: pass the returned nextCursor as cursor to fetch the next page.
- **search_materials** (`travel.citematerial_search_materials.search`): Search tracked materials by free-text query (case-insensitive substring matched against name, slug, symbol, category, and group) with optional exact category or group filters. Returns summary projections with cursor pagination. Served from the static /api/v1/materials.json artefact. Use list_materials for the plain paginated catalogue without text search.
- **get_disruptions** (`travel.citematerial_get_disruptions.get`): Retrieve verified supply disruptions from the static /api/v1/disruptions.json artefact. Unverified automated detection signals are excluded unless include_unverified is true. Results are paginated and returned as summary records by default; pass detail="full" for complete dossiers (impact assessments, lifecycle history). Canonical successor to list_disruptions, which remains available with identical semantics.
