# Dreadcast Weather

World forecasts; radar; alerts (US, Canada, NZ, Europe, UK); lightning; snowfall, wind, temperature.

Hosted MCP server `https://mcp.dreadcast.app/mcp`, listed in the official MCP registry as `app.dreadcast/weather`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Severe weather happening now** (`travel.weather_get_severe_weather_now.get`): The severe weather happening right now, the most severe kinds first and, within a kind, the most people affected first: US National Weather Service warnings (tornado, severe thunderstorm, flash flood, flood, high wind, blizzard, ice storm and more) with how many people they cover, hurricanes and tropical storms, large US wildfires, earthquakes of magnitude 4.5 or more worldwide, and the strongest storms on radar in the United States and Europe. Also which states have the most warnings. Where the client can show it, an interactive map of the events comes too.
