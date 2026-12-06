# London Tourist Map

London sights, hidden gems, checked opening hours, ticket prices, step-free Tube and a day planner.

Hosted MCP server `https://londontouristmap.com/mcp`, listed in the official MCP registry as `com.londontouristmap/london-tourist-map`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find London places** (`places.london_tourist_map_find_london_places.search`): Search 463 London sights, museums, parks, markets, hidden gems and day trips from the London Tourist Map, with opening hours checked on official websites, current ticket prices and the nearest Tube station (with step-free access). Use for questions like "free things to do in London", "rainy day ideas", "hidden gems near Covent Garden", "step-free museums" or "what's open on Sunday". Returns up to 15 places, each with a link to it on the map.
- **Plan a London trip** (`places.london_tourist_map_plan_london_trip.get`): Plan a 1-7 day London sightseeing trip: groups places into days by area, in walking order, with the time each visit takes and the walks or Tube hops between them. Give the places the person wants, or interests to pick the best-loved ones. Returns the days plus a link to the interactive plan on the London Tourist Map (map, opening hours for their dates, lunch stops, booking checklist and printable PDF).
