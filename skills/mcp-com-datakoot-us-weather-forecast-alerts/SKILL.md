# Weather & Geo Intel MCP

US weather & geo for AI agents: forecasts, alerts, earthquakes, elevation, geocoding. No keys.

Hosted MCP server `https://weather.datakoot.com/mcp`, listed in the official MCP registry as `com.datakoot/us-weather-forecast-alerts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Earthquakes** (`travel.us_weather_forecast_earthquakes.get`): List recent earthquakes worldwide from the USGS feed. Filter by minimum magnitude, look-back window in days, and optionally a bounding box or a point+radius (km). Returns magnitude, place, time, depth and coordinates.
