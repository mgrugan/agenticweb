# Cuelark Data

Free no-key public data: USGS earthquakes, airports, world time, US aircraft and ZIP codes.

Hosted MCP server `https://data.cuelark.com/mcp`, listed in the official MCP registry as `com.cuelark/data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent earthquakes** (`data.data_earthquakes_recent.get`): Latest earthquakes worldwide from the USGS feed (updated every minute). Filter by minimum magnitude and time window; sorted newest first or by magnitude.
- **Earthquakes near a place** (`data.data_earthquakes_near.get`): Earthquakes within a radius of a latitude/longitude, from the USGS feed, nearest first data includes distance_km.
- **Local time in a city** (`data.data_city_time.get`): Current local time, time zone, UTC offset, daylight saving changes and today's sunrise/sunset for a city (any place with 15,000+ people, GeoNames). Accepts a name like 'Pune' or a slug like 'pune-in'.
