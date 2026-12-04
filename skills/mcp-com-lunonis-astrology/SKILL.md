# Lunonis Astrology

Birth charts, synastry and birth-place search from an ephemeris. Free, read-only, nothing stored.

Hosted MCP server `https://lunonis.com/mcp`, listed in the official MCP registry as `com.lunonis/astrology`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`places.astrology_search_places.search`): Find birth cities by name. Returns up to 6 candidates { id, name, region, country }, the biggest first. Use it to disambiguate a city, then pass the chosen id as the place of natal_chart or compatibility.
