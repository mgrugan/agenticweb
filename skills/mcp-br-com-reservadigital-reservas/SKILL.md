# ReservaDigital

Search and book short-stay rentals in Brazil, or list and import your own property for free.

Hosted MCP server `https://reservadigital.com.br/mcp`, listed in the official MCP registry as `br.com.reservadigital/reservas`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search short-stay rentals** (`media.reservas_search_listings.search`): Find published rentals. With check_in and check_out, returns only listings free for the whole stay, each with the total price. Prices in BRL.
- **List cities** (`media.reservas_list_cities.get`): Cities with published listings.
- **List amenities** (`media.reservas_list_amenities.get`): Amenity slugs, for searching or for describing a property.
