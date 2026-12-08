# BookGather

Find author events (signings, library talks, festivals) and authors available for bookings.

Hosted MCP server `https://mcp.bookgather.com/mcp`, listed in the official MCP registry as `com.bookgather/bookgather`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search author events** (`search.bookgather_search_events.search`): Find upcoming author events listed on BookGather: book signings, readings, library and bookstore author events, book festivals and online author talks. Filter by keywords, place and date. Returns title, date (UTC), location, cost and the event page link.
- **Search authors** (`search.bookgather_search_authors.search`): Find authors on BookGather by name, genre or location. Set bookable_only to list authors who accept bookings for school visits, library programs, book clubs, signings, festivals or virtual visits, with their posted fee range. Returns genres, books, booking details and the profile link where a host can send a booking request.
