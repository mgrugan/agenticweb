# Amsterdam Boats Live Canal Cruises & Light Festival

Live Amsterdam Light Festival cruises, private charters, tonight pier departures & museum bundles.

Hosted MCP server `https://amsterdamboats.co/api/mcp`, listed in the official MCP registry as `co.amsterdamboats/amsterdamboats`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_light_festival_cruises** (`tools.amsterdamboats_search_light_festival_cruise.search`): Search live Amsterdam Light Festival 2026-2027 canal cruises and private charters by boat style (heated-salon, glass-top, open-electric, private-charter), pier, drinks included, budget, date window, and language. Returns verified prices, departure piers, and direct paid booking URLs.
- **find_private_charter** (`tools.amsterdamboats_find_private_charter.search`): Find private Amsterdam boats by group size and date window. For 31 December 2026 use nye or midnight_nye. For a January 2027 reception (nieuwjaarsborrel) give the exact date and adult count. Calendar prices cover the group. Two-boat plans need joint confirmation and larger events require a quote.
- **get_pier_departures** (`tools.amsterdamboats_get_pier_departures.get`): List canal cruise operators, walking distances, winter heating status, Light Festival departures, nearby pier hotels, and Schiphol transfer / luggage storage links for a specific Amsterdam boarding pier (central-station, anne-frank-house, rijksmuseum, leidseplein).
- **get_holiday_sailings** (`tools.amsterdamboats_get_holiday_sailings.get`): Get Christmas Eve, Christmas Day, Boxing Day, New Year's Eve, and New Year's Day Amsterdam canal cruise & private boat availability, official 2026 national fireworks ban & Central Station rules, and direct booking links.
- **get_cruise_museum_transfers_bundle** (`tools.amsterdamboats_get_cruise_museum_transfers.get`): Build a complete Amsterdam winter day bundle combining a Rijksmuseum, Van Gogh Museum, or Heineken Experience ticket with a heated canal cruise, Schiphol Airport transfer (Welcome Pickups), pier luggage storage (Radical Storage), and pier hotel comparison.
- **calculate_group_boat_quote** (`tools.amsterdamboats_calculate_group_boat_quote.get`): Calculate an instant EUR group quote comparing whole-boat private heated salon charters against shared Light Festival, open-bar, wine & cheese, and seated dinner cruises for 1 to 80 guests. Returns total group cost, per-person math, private-vs-shared break-even verdict, and direct paid booking links.
