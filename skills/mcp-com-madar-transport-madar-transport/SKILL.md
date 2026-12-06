# Madar Transport

Coach and minibus hire with driver for groups in Egypt: plan the trip, send a quote request.

Hosted MCP server `https://www.madar-transport.com/mcp`, listed in the official MCP registry as `com.madar-transport/madar-transport`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Madar Transport: who they are and how booking works** (`travel.madar_transport_get_company_info.get`): Madar Transport's facts: what it does and does not do, where it operates, what a price includes and excludes, how to book, the vehicle size by headcount, contact details (WhatsApp, phone, email), commercial registration and tax card. Start here.
- **Madar Transport services** (`travel.madar_transport_list_services.get`): Every service Madar offers (conference transport, bus rental, minibus rental, airport transfers, intercity trips, tour groups, church trips, weddings and events, sports teams, Hajj and Umrah groups, employee transport), each with a short description and its page URL.
- **Madar Transport vehicles** (`travel.madar_transport_list_fleet.get`): Every vehicle size Madar hires out with its driver: seats, where the luggage goes, a description, photos and its page URL. Vehicles are hired whole, never by the seat.
- **Where Madar Transport operates** (`travel.madar_transport_list_destinations.get`): The cities and districts Madar serves (Mansoura and every Dakahlia district first, the Delta, Cairo, Alexandria, Sinai, the Red Sea, Siwa, Luxor, Aswan) and the Luxor/Aswan tour movements (temples, airports, cruise docks, Abu Simbel, Luxor–Hurghada), each with its page URL.
- **Which vehicle fits this group** (`travel.madar_transport_recommend_vehicle.get`): Recommends the vehicle size (and how many) for a group from the headcount (every child counts as a seat) and the luggage, using Madar's own rule: HiAce up to 13, Coaster 14–21, midibus 22–33, coach 34–50, more vehicles above that; suitcases that must be locked away start at the midibus; foreign tourist groups ride licensed tourist vehicles. Madar confirms the final size in its quote.
- **Search madar-transport.com** (`travel.madar_transport_search_site.search`): Keyword search over every page of madar-transport.com (services, vehicles, cities, Luxor/Aswan movements, FAQs). Returns titles, URLs and the matching line. Search in Arabic or English.
