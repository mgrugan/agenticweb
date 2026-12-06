# Sidetrip Weather

Live forecasts and air quality for any place on earth. Demo by Sidetrip Connect. No API key.

Hosted MCP server `https://demo-weather.sidetrip.ai/mcp`, listed in the official MCP registry as `ai.sidetrip.connect/weather`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **current_weather** (`travel.weather_current_weather.get`): Read the current temperature, wind, precipitation, cloud cover, and conditions at a latitude and longitude from Open-Meteo. Use this for the weather right now. Call geocode_place first when you only have a place name. Read-only, no API key.
- **daily_forecast** (`travel.weather_daily_forecast.get`): Read the daily high, low, precipitation, wind, sunrise, and sunset for a latitude and longitude from Open-Meteo. Use this for a multi-day outlook, up to 16 days. Call geocode_place first when you only have a place name. Read-only, no API key.
- **hourly_forecast** (`travel.weather_hourly_forecast.get`): Read hour-by-hour temperature, precipitation probability, wind, and cloud cover for a latitude and longitude from Open-Meteo. Use this when the hour matters. Call geocode_place first when you only have a place name. Read-only, no API key.
- **air_quality** (`travel.weather_air_quality.get`): Read the current European AQI, US AQI, and pollutant concentrations at a latitude and longitude from the Open-Meteo air-quality API. Use this for air quality, smoke, or pollution. Call geocode_place first when you only have a place name. Read-only, no API key.
