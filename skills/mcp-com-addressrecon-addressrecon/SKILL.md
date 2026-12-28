# AddressRecon

US place facts from public data: FEMA hazards, insurance costs, rent, climate, military BAH.

Hosted MCP server `https://mcp.addressrecon.com/mcp`, listed in the official MCP registry as `com.addressrecon/addressrecon`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a place** (`places.addressrecon_find_place.search`): Find states, provinces, counties, census divisions and cities of 50,000+ by name.
- **Rank cities by FEMA risk** (`places.addressrecon_rank_cities.get`): Rank US cities of 50,000+ on FEMA National Risk Index scores across each whole city: hazard (risk) or community resilience. Ranks are national.
- **List measures** (`places.addressrecon_list_measures.get`): The measures area_profile and measure_distribution report, with units.
- **Dataset sources** (`places.addressrecon_dataset_info.get`): Loaded datasets with publisher, link and data date; give a key for its licence.
