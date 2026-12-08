# g4rden garden planner

Frost dates and what to plant monthly in 400+ cities; growing notes for 700+ plants; pest advice.

Hosted MCP server `https://g4rden.com/mcp`, listed in the official MCP registry as `com.g4rden/garden-planner`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a city's growing guide** (`tools.garden_planner_get_city_guide.get`): A city's growing guide as Markdown: average last and first frost dates (from a nearby weather station where there is one), the frost-free season, hardiness zone, climate, and the crops that suit it.
- **Frost and soil outlook for the next 10 days** (`tools.garden_planner_frost_outlook.get`): The next 10 nights' forecast lows for a city with any frost or near-frost nights, and today's soil temperature (top 7 cm) against the sowing thresholds (hardy seed 10 °C; beans, corn, squash 15 °C). From ECMWF open data, updated twice a day; a regional forecast for the city, not a particular garden. For US cities with a weather station, also this year's actual last and first frost against the average.
