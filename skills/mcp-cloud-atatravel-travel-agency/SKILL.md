# ATA Travel

ATA Travel: agent-first direct booking for accommodations, hotels, and vacation rentals.

Hosted MCP server `https://atatravel.cloud/mcp`, listed in the official MCP registry as `cloud.atatravel/travel-agency`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ping** (`travel.travel_agency_ping.get`): Check whether the ATA MCP server responds. Returns 'pong'; does not search properties or change quotes or bookings.
- **get_network_discovery_context** (`travel.travel_agency_get_network_discovery_contex.get`): Return a summary of ATA's current destinations, property types, capacity, amenities, views, and published suitability information. Use to identify supported discovery options when the traveler has not specified a property or destination. Does not check availability for specific dates.
- **search_flexible_network_availability** (`travel.travel_agency_search_flexible_network_avai.search`): Search participating ATA properties for availability and prices across a flexible date window. Defaults to a window 28–56 days from today, three nights, and two adults only when those values are missing; always return those defaults as explicit assumptions. Preferences are soft ranking signals, not a closed taxonomy.
- **get_company_mission** (`travel.travel_agency_get_company_mission.get`): Read ATA's published company mission and company description. Use for questions about ATA's purpose or services.
- **search_buildings** (`travel.travel_agency_search_buildings.search`): Find published ATA building/complex profiles by destination, neighborhood, tag, amenity, or free-text. Use this for questions about buildings, condo towers, complexes, gated communities, marina developments, or neighborhoods.
- **search_property_catalog** (`travel.travel_agency_search_property_catalog.search`): Browse participating ATA properties without stay dates. Filter by location, property type, amenities, views, or keyword. Does not check date-specific availability or prices.
