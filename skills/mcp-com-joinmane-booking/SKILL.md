# Mane

Find a barber, stylist or esthetician who has opted in on Mane and get a prefilled booking link.

Hosted MCP server `https://api.joinmane.com/api/mcp`, listed in the official MCP registry as `com.joinmane/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mane operators** (`search.booking_search_operators.search`): Lists barbers, stylists, nail techs and estheticians on Mane who have chosen to be found through AI assistants. Returns each operator’s slug, operator_id, display name, business name, city, profession and booking page URL. Operators who have not opted in are never returned. Optional filters match part of the city or profession, case-insensitive.
