# AwayKeep

AwayKeep trip planner for agents: bucket list to full itinerary. Read/write your trips over OAuth.

Hosted MCP server `https://api.awaykeep.com/mcp`, listed in the official MCP registry as `com.awaykeep/awaykeep`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Awaykeep destinations** (`travel.awaykeep_search_destinations.search`): Search the public Awaykeep destination catalog by text, country, region or travel style. Returns destinations with guide links where published and intent URLs (add to bucket list / plan a trip). Read-only; pagination uses has_more/next_offset.
- **Search Awaykeep guides** (`travel.awaykeep_search_guides.search`): Search published Awaykeep destination guides. Returns guide and section URLs plus intent URLs. Read-only; pagination uses has_more/next_offset.
- **Search Awaykeep places** (`travel.awaykeep_search_places.search`): Search Awaykeep public places (OpenStreetMap ODbL derivative; attribution included in every response and must be kept), optionally scoped to a destination_id. Read-only.
