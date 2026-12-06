# La Cartelera

Live stand-up comedy shows, venues and comedians in Mexico and Latin America. Read-only.

Hosted MCP server `https://lacartelera.app/mcp`, listed in the official MCP registry as `app.lacartelera/cartelera`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cities with upcoming shows** (`tools.cartelera_list_cities.get`): Cities that have upcoming comedy shows, with the slug to pass to find_shows and the count.
- **Find shows by city, date or venue** (`tools.cartelera_find_shows.search`): Upcoming stand-up / comedy shows. Filter by city slug (from list_cities), a window (today, weekend, upcoming = next 60 days) or an explicit date_from/date_to (YYYY-MM-DD, max 92 days), and optionally a venue slug. Dates are Mexico City time.
- **Search shows, comedians and venues** (`tools.cartelera_search.search`): Search by name across upcoming shows (next 60 days), comedians and venues. Query of 2+ characters.
