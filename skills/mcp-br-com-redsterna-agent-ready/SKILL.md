# Redsterna Agent Ready

Public travel destinations and published itineraries from Redsterna. Read-only MCP.

Hosted MCP server `https://api.redsterna.com.br/mcp`, listed in the official MCP registry as `br.com.redsterna/agent-ready`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search destinations** (`travel.agent_ready_redsterna_search_destination.search`): Search the public travel destination catalog by city, country, supported curated region (e.g. Chapada dos Veadeiros), or interests observed in completed trips. Ranks interest matches using public itinerary evidence; returns country, coordinates and slug for disambiguation. For existing trip itineraries use redsterna_search_itineraries; not a live availability search.
- **Search itineraries** (`travel.agent_ready_redsterna_search_itineraries.search`): Search published completed travel itineraries by city, title and interest categories. City matches take priority over incidental title mentions. Use destination_slug from redsterna_search_destinations to resolve homonyms. Returns public identifiers for redsterna_get_itinerary.
- **List interests** (`travel.agent_ready_redsterna_list_interests.get`): List supported travel interest categories.
- **Get planning guide** (`travel.agent_ready_redsterna_get_planning_guide.get`): Read general travel planning guidelines and limitations. Does not generate, save or reserve a trip.
- **Get platform capabilities** (`travel.agent_ready_redsterna_get_platform_capab.get`): Discover Redsterna public features and account requirements.
