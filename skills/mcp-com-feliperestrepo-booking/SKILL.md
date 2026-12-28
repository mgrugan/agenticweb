# Felipe Restrepo Photography booking

Check dates, book and pay a boudoir or fashion photo session in Palm Beach County, Florida.

Hosted MCP server `https://feliperestrepo.com/wp-json/agente/v1/mcp`, listed in the official MCP registry as `com.feliperestrepo/booking`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Felipe Restrepo Photography** (`media.booking_get_business_info.get`): Who Felipe Restrepo Photography is, what it photographs, the area it serves, languages and public contact details.
- **Services and prices** (`media.booking_get_services_and_prices.get`): Current photography services and their published prices in US dollars for Felipe Restrepo Photography. Optionally filter by a word such as "proposal", "wedding", "family" or "boudoir".
- **Open dates** (`media.booking_check_open_dates.get`): Open days and start times for a photo session with Felipe Restrepo Photography in the next 30 days (Florida time). Read live from the booking system and the photographer's calendar. It does not book or hold anything; the person books on the booking page.
- **How to book** (`media.booking_get_booking_info.get`): Where to see open dates and book a session with Felipe Restrepo Photography, and how to ask a question first. Returns links only; it does not book anything.
- **Services you can book** (`media.booking_list_bookable_services.get`): Services of Felipe Restrepo Photography that can be booked and paid here, with service_id, price, deposit and duration. Start here to book.
