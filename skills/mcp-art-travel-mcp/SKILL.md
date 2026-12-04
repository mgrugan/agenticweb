# travel.art

Verified art-travel data: art events, museum hours and room status by date, layovers, itineraries.

Hosted MCP server `https://mcp.travel.art/`, listed in the official MCP registry as `art.travel/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find art events** (`travel.mcp_find_art_events.search`): Search travel.art's calendar of art events — biennales, art fairs, festivals, major museum exhibitions. Returns dates, city, venues, ticket summary and prices by tier, status (scheduled / postponed / cancelled), last-verified date and a link to the travel.art guide. Ended events are excluded unless includePast is true or the date filters ask for the past. Example questions: 'when is documenta 16', 'art fairs in March 2027', 'what's on in London in October'.
- **Find museum guide** (`travel.mcp_find_museum_guide.search`): travel.art's museum visitor guides (Louvre, Vatican Museums, Uffizi, British Museum, Prado, Met, MoMA and more): ticket prices, booking advice, opening hours by weekday, closed days, entrance, essential works in viewing order, route duration and a link to the full route. Example questions: 'how to visit the Louvre', 'is the Uffizi open on Monday', 'British Museum must-see'.
- **Find layover itinerary** (`travel.mcp_find_layover_itinerary.search`): travel.art's short art trips for a flight connection (3–6 hours on the ground) from hub airports: which airport, transfer time and fare into the city, minimum layover, the art to see, days to avoid, and a link to the hour-by-hour plan. Example questions: 'art layover in Rome from Fiumicino', '5 hours at Heathrow', 'Louvre from CDG between flights'.
- **Get city art itinerary** (`travel.mcp_get_city_itinerary.get`): travel.art's day-by-day art itinerary for a city (2–3 days): what to see each day, in which area, plus the city's museum routes, art events on the given dates and cities within reach by train or car. Example questions: '3 days of art in Paris', 'Berlin art weekend'.
- **Recommend an art trip** (`travel.mcp_recommend_art_trip.get`): Build an art trip for a city from travel.art's published guides only: events running on the trip dates, museum routes, the city itinerary, layover plans, and cities within reach (travel time, mode) with their events on the same dates. No invented facts — everything links to a travel.art guide.
