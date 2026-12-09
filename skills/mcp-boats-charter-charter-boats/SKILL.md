# charter.boats

Search 14,000+ charter boats with live prices, plus marinas, anchorages, routes and itineraries.

Hosted MCP server `https://charter.boats/mcp`, listed in the official MCP registry as `boats.charter/charter-boats`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Charter Boats** (`search.charter_boats_search_boats.search`): Search charter boats by location, name, type, dates, capacity, budget. The response `total_matching` is the FULL count of matching boats — results are the top `limit` of those, so phrase counts from it ("8 of 48 available") and re-call with a higher limit when the guest wants more. Pass the guest's dates as they gave them. Each boat sets its own changeover day (`checkinout_days`) and its own minimum stay in nights (`min_charter_days`), so the week a boat can actually be sold may not start on the day asked for — `price_summary` always names the real week, and it is the one sentence to quote, as
- **Find Sailing Routes** (`search.charter_boats_search_routes.search`): Find sailing passages between destinations with distance and difficulty.
- **Find Sailing Itineraries** (`search.charter_boats_search_trips.search`): Find existing curated sailing itineraries by location, name, duration, activities.
- **Find Direct Flights to a Destination** (`search.charter_boats_search_flights.search`): Direct flights observed landing at the airports that serve a place over the latest season, one row per origin and destination airport with every airline on that pair folded together. It names no airline and no price and is not a timetable or a booking: a row shows that passenger airlines' aircraft land there on that pattern, not that a seat is for sale. It covers direct flights only: when none comes from the guest's origin, say that connecting flights through other airports may exist and are not listed here. `airports` are the airports the place is served by, best first. For one place they car
