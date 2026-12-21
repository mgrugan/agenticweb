# Dahlak Tours (Eritrea)

Private Eritrea tours: prices, 2027 dates, availability checks, visa, permits, car hire, quotes.

Hosted MCP server `https://dahlaktours.com/wp-json/dahlak/v1/mcp`, listed in the official MCP registry as `com.dahlaktours/tours`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tours** (`tools.tours_search_tours.search`): Search Dahlak Tours' private tours in Eritrea by keyword, destination, activity, length or budget. All tours are private and most start any day. Returns short summaries; call get_tour_details for the full itinerary. Prices are per person for 2 sharing, paid in cash on arrival; no booking or payment happens here.
- **Fixed 2027 departure dates** (`tools.tours_list_fixed_departures.get`): List the scheduled 2027 departure dates (festival tours and fixed-date itineraries). Every trip is private, including on these dates; travellers who are happy to share with other travellers can ask Dahlak about a discount. Every other tour runs privately on any day the traveller chooses.
- **Eritrea visa assistance** (`tools.tours_get_visa_assistance_info.get`): How Dahlak Tours helps travellers get an Eritrea visa on arrival (pre-approved): fees, what to send, how long it takes, how the fee is paid, refund rule, and what happens at the airport. Open to travellers who do not book a tour. There is no Eritrean e-visa.
- **Eritrea travel permits** (`tools.tours_get_travel_permit_info.get`): Explains Eritrea's travel permits for leaving Asmara: who arranges them, cost, timing, and which places are currently open to visitors. Permits are only issued with a Dahlak car and guide and are included in tour prices.
- **Car rental in Eritrea** (`tools.tours_get_car_rental_info.get`): Car rental in Eritrea from Dahlak's own fleet: vehicles, self-drive vs with driver, requirements, deposit, what is included, and where self-drive is allowed.
