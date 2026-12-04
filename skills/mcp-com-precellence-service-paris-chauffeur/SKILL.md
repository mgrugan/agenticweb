# Precellence Service — Paris chauffeur prices

Paris private chauffeur prices incl. VAT: transfers, hourly hire 3-12 h, full day. Read-only.

Hosted MCP server `https://precellence-service.com/mcp`, listed in the official MCP registry as `com.precellence-service/paris-chauffeur`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Service conditions — Precellence Service** (`tools.paris_chauffeur_voir_conditions.get`): Service conditions of Precellence Service, generated from the tariff and rules in force: vehicle classes (passengers, luggage, minimum fare, hourly rate), fixed-price zones, long distance, hourly hire (chauffeur at your disposal by the hour, half day or full day: minimum hours, sold durations, block prices per class, km included, overtime per started half hour, price per extra km, weekly rate, Maybach hourly rate), intermediate stops (stopovers, legs, drop-offs on the way, when the tariff in force has them: price per hour started on short trips, legs per km on long trips, bookable on the websi
- **Chauffeur packages — hourly blocks, day trips, ski resorts (Precellence Service)** (`tools.paris_chauffeur_voir_forfaits.get`): Read-only catalogue of the named chauffeur packages of Precellence Service, Paris, with their prices including VAT per vehicle class, read from the tariff in force: (1) "duration": hourly hire blocks sold online (3, 4, 5, 6, 8, 10, 12 hours), with hours, km included, what is included, the overtime and extra-km prices and a booking link template (booking_url_template: the booking form with the duration and class set), and the week (6 days × 8 h, same chauffeur, on written request); (2) "destination": day trips from Paris with an agreed itinerary (Champagne / Reims, Normandy, Mont-Saint-Michel, 
