# BlackLine Limousine Service

BlackLine Limousine Service: search chauffeur coverage, read local guides and request bookings.

Hosted MCP server `https://blacklinelimousineservice.com/api/mcp.php`, listed in the official MCP registry as `com.blacklinelimousineservice/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search transfer coverage** (`search.booking_search_coverage.search`): Find BlackLine Limousine Service pages for an airport (IATA code or name), FBO, hotel, train station, cruise port, city, country, event, service or travel topic. Returns titles, summaries and URLs (with Markdown versions).
- **Booking options** (`search.booking_get_booking_options.get`): Services, vehicle classes, what is included, contact channels, the instant-quote web booker link and booking policies.
