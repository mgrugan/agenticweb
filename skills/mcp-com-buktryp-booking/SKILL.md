# BukTryp

Flat-rate limo service in Toronto and the GTA: Pearson transfers, party buses, long-distance runs.

Hosted MCP server `https://buktryp.com/agent-api/mcp.php`, listed in the official MCP registry as `com.buktryp/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the site** (`tools.booking_search_coverage.search`): Find BukTryp pages for a city, airport, venue, event, service or topic. Returns titles, summaries and URLs.
- **Booking options** (`tools.booking_get_booking_options.get`): Services, vehicles, coverage, pricing rules, contact channels, the online booker link and booking policies.
