# Travel Experts

Concierge in Mykonos, Paros, Tinos and Athens: villas, transfers, helicopters, tours, tables.

Hosted MCP server `https://mykonostravelexperts.com/api/concierge.php`, listed in the official MCP registry as `com.mykonostravelexperts/travel-experts`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a villa** (`travel.travel_experts_search_villas.search`): Private villas in Mykonos, Paros, Antiparos, Tinos and Athens with what we know of each area, and per-night from-prices where published. The team sends a written shortlist with exact prices for the dates.
- **Transfers, drivers and helicopters** (`travel.travel_experts_search_transfers.search`): Ways to get around and between islands with prices: airport and port transfers, car or Mercedes Vito with driver, private boat transfers from Mykonos to other islands, and helicopter flights.
- **Tours and villa experiences** (`travel.travel_experts_search_experiences.search`): Private day tours (Athens, Delphi, Meteora, Sounion and more), Tinos Jeep village tours, scenic helicopter flights and services at your villa: chef, bartender, DJ, massage, photographer, decoration.
- **Ask for a full trip proposal** (`travel.travel_experts_plan_trip.get`): Prepares a request for a complete proposal (villa, transfers, boat days, tables, services) for given dates and group, and returns a pre-filled WhatsApp message and email to the right island team. Sends nothing by itself.
- **How booking works** (`travel.travel_experts_get_terms.get`): Deposits, written quotes, the availability promise, response times and contacts for each island.
