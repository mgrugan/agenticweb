# Catamaran Book

Sailing and power catamaran charters: weekly prices, real availability, boat details, enquiries.

Hosted MCP server `https://catamaranbook.com/mcp`, listed in the official MCP registry as `com.catamaranbook/charter`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search destinations** (`media.charter_search_destinations.search`): Find charter destinations (countries, regions, islands, towns, marinas) we have boats in, with how many boats each has. Use the returned `slug` as `destination` in search_boats.
- **Search boats** (`media.charter_search_boats.search`): Search charter boats by destination, dates, boat type, guests and cabins. Returns up to 10 boats per page (pages 1–5). With check_in/check_out, each price is the all-in charter total for those dates (our fee included); without dates it is a 'from' price per day. Prices are a guide: call get_quote for a specific boat and dates, and send the person the link to book.
- **Search (boats)** (`media.charter_search.search`): Find charter boats matching a free-text query. Returns ids to pass to fetch. For dates, prices and filters use search_boats and get_quote.
