# Austin Happy Hour Database

Find Austin happy hours by day, time, or location, with food and drink deals and venue source links.

Hosted MCP server `https://mcp.austinhappyhourdatabase.com/`, listed in the official MCP registry as `com.austinhappyhourdatabase/happy-hours`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **HHDB Public Prep** (`places.happy_hours_hhdb_public_prep.get`): Check public MCP readiness, listing count, cache state, and available read-only tools.
- **List Happy Hours** (`places.happy_hours_list_happy_hours.get`): Return paginated public Austin happy-hour listing summaries. Results are sanitized public data only.
- **Search Happy Hours** (`places.happy_hours_search_happy_hours.search`): Search public Austin happy-hour listings by text, area, day, and item type. Use area slugs from https://austinhappyhourdatabase.com/api/v1/areas.
- **Find Happy Hours** (`places.happy_hours_find_happy_hours.search`): Find detailed public Austin happy-hour candidates by text, area, active day/time, category, and proximity. Use area slugs from https://austinhappyhourdatabase.com/api/v1/areas. Returns matching schedules, offers, coordinates, source links, revision metadata, straight-line distance in meters, and remaining deal time for crawl planning.
- **Get Happy Hour** (`places.happy_hours_get_happy_hour.get`): Return one public Austin happy-hour listing by slug or exact name. Results are sanitized public data only.
