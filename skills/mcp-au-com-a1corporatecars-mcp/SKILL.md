# A1 Corporate Cars

Australian chauffeur service: fleet, cars for a group, cities covered and how to book (read-only).

Hosted MCP server `https://a1corporatecars.com.au/mcp`, listed in the official MCP registry as `au.com.a1corporatecars/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About A1 Corporate Cars** (`media.mcp_get_overview.get`): What A1 Corporate Cars does, the cities it covers (and does not), each kind of trip with what to send when booking, hours, how pricing works (quoted per trip), and the booking page, phone, WhatsApp and email.
- **Cars that fit a group** (`media.mcp_find_cars_for_trip.search`): The cars A1 runs that seat the given number of passengers (and, where confirmed, carry the given number of bags), smallest first. Without arguments, the whole fleet. Each car says which kind to ask for when booking (bookAs).
- **Does A1 run cars in a city?** (`media.mcp_check_city_coverage.get`): Whether A1 runs chauffeur cars in a city, with its airport and the page to read. Covers Sydney, Melbourne, Brisbane, Gold Coast, Perth, Adelaide, Hobart and Canberra; not Darwin or regional towns.
