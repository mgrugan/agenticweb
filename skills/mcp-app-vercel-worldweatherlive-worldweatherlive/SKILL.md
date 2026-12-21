# WorldWeather Live

Weather for 5.35M+ locations in 246 countries and territories. Daily forecast benchmarks on the web.

Hosted MCP server `https://worldweatherlive.io/mcp/`, listed in the official MCP registry as `app.vercel.worldweatherlive/worldweatherlive`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`travel.worldweatherlive_search_places.search`): Returns matching cities or Korean districts with names and coordinates for a place name.
- **Station coverage** (`travel.worldweatherlive_station_coverage.get`): Returns station counts, provider URLs and network retrieval status, globally or by two-letter country code. Counts can include recent reports from delayed networks.
- **Station reports** (`travel.worldweatherlive_station_reports.get`): Returns recent station measurements with UTC timestamps, optionally filtered by country, network and station ID. Reports can be up to three hours old. Humidity may be derived.
- **Weather at coordinates** (`travel.worldweatherlive_weather_at.get`): Returns current conditions estimated at a latitude and longitude from up to 16 stations within 500 km. Optional elevation adjusts temperature. Differences are estimate minus observation.
- **Integrated weather** (`travel.worldweatherlive_integrated_weather.get`): Returns current point weather, DePIN-style trimmed regional means, precipitation evidence, PM2.5 and PM10, and a temperature support score. Unknown precipitation is not dry. Support is not an accuracy probability.
