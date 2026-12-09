# Next Stop Comedy

Search live stand-up comedy shows, check live ticket pricing, and get pre-filled checkout links.

Hosted MCP server `https://www.nextstopcomedy.com/api/public/mcp`, listed in the official MCP registry as `com.nextstopcomedy/shows`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search upcoming Next Stop Comedy shows** (`search.shows_search_shows.search`): Search upcoming, published, public Next Stop Comedy stand-up shows by city/venue/ZIP text query, latitude/longitude radius, ISO 8601 date window, or performance language. Returns venue details, time zone, currency, active ticket tiers with fee-inclusive pre-tax package prices, and attributed show links. Never exposes private or draft events.
