# Halta

Motorhome stopovers, campsites, dump stations, LPG, toilets, weather, snow and routes across Europe.

Hosted MCP server `https://mcp.halta.camp/public`, listed in the official MCP registry as `camp.halta/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Official fuel prices (Slovenia)** (`travel.mcp_fuel_prices.get`): Whether Slovenia has official prices for petrol 95 and diesel, in EUR per litre. Slovenia's weekly government price caps ended on 15 December 2026; since then sellers set their own prices, so the answer is normally that there is no official price (available=false), and the last capped week is returned as history only, not as today's price. If caps return, the current week's prices come with last week's and next week's when published; they apply at all stations except those on motorways and expressways. Other fuels and other countries are not covered.
- **Find a place** (`travel.mcp_geocode.get`): Turns a place name or address in Europe into coordinates, best match first. An optional country code narrows the search. For a ski area or its peak the result also lists the area's valley lift stations. When nothing matches, didYouMean lists similar names. Data: OpenStreetMap.
