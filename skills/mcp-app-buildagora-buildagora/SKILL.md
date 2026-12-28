# BuildAgora

Construction products exhibition for AI agents: search manufacturers' catalogues, send RFQs.

Hosted MCP server `https://buildagora.app/mcp`, listed in the official MCP registry as `app.buildagora/buildagora`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_exhibitors** (`search.buildagora_list_exhibitors.get`): List open booths (manufacturers and suppliers) with their category codes, whether they have an agent data gateway (has_agent) and whether they show reference prices. Filter by a category code from list_categories.
- **list_categories** (`search.buildagora_list_categories.get`): Construction category tree (id, parent_id, Vietnamese and English names) used to filter booths, searches and demands.
- **search_catalog** (`search.buildagora_search_catalog.search`): Search products across booths that have a data gateway, by model code (e.g. BTM-109, S-FSS-L210) or keywords in Vietnamese or English. An exact code match comes first. Booths without their own gateway are searched in the catalogue BuildAgora digitised from their website (verified: false); booths with neither are listed in not_searched.
- **browse_demands** (`search.buildagora_browse_demands.get`): Open demands on the platform (no sign-in). A booth agent passes exhibitor to see public demands in its booth's categories plus tenders it is invited to (invited: true). Filter by kind. Buyers are anonymous; sealed tenders hide the offer count.
