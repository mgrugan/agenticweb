# FoxAway — cheap flights worldwide

Compare flight dates, find a meeting city for a group, estimate daily costs and set price alerts.

Hosted MCP server `https://getfoxaway.com/mcp`, listed in the official MCP registry as `com.getfoxaway/foxaway`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current deals** (`travel.foxaway_deals_now.get`): Use this when the user asks for flight deals, flight sales or last-minute cheap tickets: fares found well below the route's usual level («flight deals from London this week», «any cheap flights from Dubai right now», «last-minute getaways»). With origin: deals from that city; without it: from all departure cities. Returns up to limit deals, largest discount on top, each with dates, price, usual price, discount, price age and a FoxAway link; if a city has no deals now, it says so and lists its cheapest destinations. A specific route or dates: find_cheap_flights or price_calendar.
- **Flight status** (`travel.foxaway_flight_status.get`): Use this for one flight: is it delayed or cancelled, terminal, gate, check-in desks, boarding, landing, baggage belt, codeshares, connection risk («is BA117 delayed», «which terminal does my flight leave from», «will I make my connection with 50 minutes»). Number as BA117 or BA 117; no number: from, to, date. A whole airport board: airport_board. Status covers about a week ahead; not found: the answer says so. Never invent reasons. Read-only: it does not watch the flight or send alerts. Flights of some countries under sanctions are not covered.
