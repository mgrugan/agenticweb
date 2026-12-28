# Party (BachWknd)

Map-first group weekend & party planner across 31 cities. Build itineraries, split costs & invite.

Hosted MCP server `https://partyworld.cc/mcp`, listed in the official MCP registry as `cc.partyworld/party`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Curated Cities** (`places.party_partyworld_cities_list.get`): Curated cities with pre-loaded spots. Use geo in later calls.
- **Search Destinations** (`places.party_partyworld_destinations_sear.search`): Search any city, suburb, or ZIP worldwide (curated or geocoded). Use the returned geo in partyworld.party.create.
