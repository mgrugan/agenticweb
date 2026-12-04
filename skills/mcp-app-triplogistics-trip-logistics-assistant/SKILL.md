# app.triplogistics/trip-logistics-assistant

Book trip logistics in chat: cars, transfers, eSIM, luggage storage, tours & flight compensation.

Hosted MCP server `https://api.triplogistics.app/mcp`, listed in the official MCP registry as `app.triplogistics/trip-logistics-assistant`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Attraction tickets & audio tours search** (`travel.trip_logistics_assis_search_tours.search`): Finds bookable attraction tickets (incl. skip-the-line) and self-guided audio tours in a city, with indicative prices, ratings and booking links. Use for requests to buy attraction tickets / museum tickets / entry tickets, or to book an audio tour or self-guided tour. Not for live-guided group tours — this service sells self-guided audio tours (created by professional guides) and tickets, not tours with a live guide.
- **Luggage storage search** (`travel.trip_logistics_assis_search_luggage_storage.search`): Finds bookable luggage storage near the user's location: left luggage points in shops, cafes and hotels with a flat daily rate per bag and insurance included. Use for any request to store / drop off / leave bags or luggage in a city — e.g. before hotel check-in, after check-out, during a layover or day trip.
- **Flight compensation eligibility check** (`travel.trip_logistics_assis_check_flight_compensation.get`): Checks if a disrupted flight qualifies for airline compensation (up to €600 per passenger under EU 261 and similar rules) and starts the claim. Use when the user's flight was delayed (3+ hours), cancelled, overbooked / boarding denied, a connection was missed, or luggage was lost or delayed — incl. flights up to 3 years ago. Free eligibility check, no-win-no-fee claim handling.
