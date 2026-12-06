# My Daily Journeys trip planning

Private trips in Vietnam, Thailand and Cambodia by Maya Dalal: products, seasons, prices, places.

Hosted MCP server `https://app.mydailyjourneys.com/api/mcp`, listed in the official MCP registry as `com.mydailyjourneys.app/trip-planning`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About My Daily Journeys** (`travel.trip_planning_get_business_profile.get`): Who My Daily Journeys (MDJ) is, where it operates, what it sells, how buying works, how to contact Maya, and the human service envelope that sets it apart from booking alone.
- **Fixed-price products** (`travel.trip_planning_list_products.get`): The fixed-price MDJ products with their USD prices and store page links (trip kick-off deposit, planning, apps, experience maps). Ground services are not listed: they are priced by quote only.
- **Price range for a fully planned trip** (`travel.trip_planning_estimate_trip.get`): A price range for a fully planned and booked MDJ trip, from the ranges MDJ publishes (per person per day, by hotel level, for a couple, everything included except international flights). The final price always comes from a supplier quote for the specific trip. The same calculation for people: https://planning.mydailyjourneys.com/tools/trip-cost-calculator
- **Maya's recommended places in a city** (`travel.trip_planning_search_recommendations.search`): Places from Maya's city maps (attractions, hidden gems, local experiences, cafes, restaurants, nightlife, shopping) with a Google Maps link. Returns at most 10 places per call, plus the link to the full map.
- **Price index (not yet published)** (`travel.trip_planning_get_price_index.get`): The MDJ price index is not yet published. For a price range use estimate_trip, and for a real price start_trip_request.
