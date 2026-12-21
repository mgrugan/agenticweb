# HambaNow

Flights, holidays, car hire and buses from South Africa - live ZAR fares from HambaNow

Hosted MCP server `https://mcp.hambanow.com/mcp`, listed in the official MCP registry as `com.hambanow/travel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports** (`tools.travel_search_airports.search`): Returns three-letter IATA airport codes by city, airport name or code (e.g. 'Cape Town', 'London', 'JNB'). Useful when a flight search starts with a place name.
- **Search holiday packages** (`tools.travel_search_packages.search`): Search HambaNow's holiday package catalogue (about 170 packages: hotels, resorts, beach breaks and tours, priced in ZAR). Filter by free text, destination or category. HambaNow has no separate hotel search; hotel stays are offered as packages.
- **Find bus locations** (`tools.travel_list_bus_locations.get`): Returns bus stop and city codes for South Africa, Botswana, Malawi, Mozambique, Namibia, Zambia and Zimbabwe. These codes can resemble airport codes but are a separate list used by search_buses.
- **List destination guides** (`tools.travel_list_destination_guides.get`): List HambaNow's travel guides for South African travellers (visa guidance, best time to go, flight routes), e.g. London, Dubai, Mauritius. Returns slugs for get_destination_guide.
- **Get bus operator guide** (`tools.travel_get_bus_operator_guide.get`): Look up a southern African bus company in HambaNow's directory (e.g. Intercape, Greyhound, Eagle Liner): contacts, routes seen in past searches and planning notes. Without a name, lists operators. Directory entries are not timetables and do not prove a route is running.
