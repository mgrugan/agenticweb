# Criora climate risk

Climate and disaster risk for any place or trip: forecasts, warnings, floods, quakes, countries, map

Hosted MCP server `https://criora.com/mcp`, listed in the official MCP registry as `com.criora/criora`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Interactive climate risk and weather map** (`travel.criora_show_risk_map.get`): Shows an interactive map in clients that render apps (Claude, ChatGPT): this week's forecast risk, hazard events and official warnings for a place, several places side by side, one event (its area, a storm's cone and track) or the whole world; layer opens it on rain, temperature or wind instead. A client without apps gets a text summary and a link. Use it when the user wants to see a place, a storm or the world on a map.
- **Hazard events in the map's view** (`travel.criora_get_map_events.get`): The hazard events the interactive map loads when the reader pans or zooms to a new view. The map calls it in clients that display it; to list the hazards near a place, use get_hazards_near.
- **One hazard event for the map** (`travel.criora_get_map_event.get`): One hazard event the interactive map opens when the reader taps a warning's area or a storm's cone: the event, or none when it is no longer listed. The map calls it in clients that display it; to list the hazards near a place, use get_hazards_near.
- **Find a place** (`travel.criora_find_place.search`): Candidate places for a name, best match first, each with coordinates, full name and kind (city, island, volcano...). Call it only when a name is ambiguous (several Springfields) or one place is used in several calls: every place tool takes a name itself and uses its best match. GeoNames gazetteer in every language; no street addresses.
