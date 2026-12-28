# Faceabot Weather

Weather forecast for any city, UV index, sunrise and sunset, pollen and air quality. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/weather`, listed in the official MCP registry as `com.faceabot/weather`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Weather now and forecast for any place** (`travel.weather_weather_forecast.get`): Current weather and the forecast (up to 9 days) for any city, address or coordinates worldwide: temperature, conditions, rain, wind, humidity, UV index, plus the next 12 hours hour by hour. Use when: someone asks about the weather, a forecast, rain, temperature or wind somewhere, today, tomorrow or this week. Example: {"location":"Paris","days":3} Data: MET Norway (CC BY 4.0), place names via OpenStreetMap. Free, no API key.
