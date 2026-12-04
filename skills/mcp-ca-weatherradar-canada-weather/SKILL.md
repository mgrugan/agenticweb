# WeatherRadar.ca Canada Weather & Water Intelligence

Live Canada radar, alerts, AQHI, Bill 118 logs, 2,627 river gauges, AAFC drought & Ontario aquifers

Hosted MCP server `https://weatherradar.ca/mcp`, listed in the official MCP registry as `ca.weatherradar/canada-weather`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Canada 1 km Live Doppler Weather Radar** (`travel.canada_weather_get_canada_weather_radar.get`): Get latest 1 km Environment Canada rain (RADAR_1KM_RRAI) and snow (RADAR_1KM_RSNO) Doppler radar timestamps (UTC and local), direct WMS PNG snapshot URLs, active precipitation summary, and interactive map link for any Canadian city, town (844+ ECCC communities), postal code/FSA, or coordinates.
- **Canada Weather Forecast & Airport Winter Hazards** (`travel.canada_weather_get_canada_weather_forecast.get`): Get live Environment Canada conditions, multi-day and 12-hour hourly forecasts, runway telemetry, and decoded airport METAR/TAF winter hazards (FZRA, FZDZ, BLSN, +SN, PL, FZFG, WHITEOUT) for any Canadian city, town (844+ ECCC communities), postal code/FSA, or coordinates.
- **Canada Active Environment Canada Weather Alerts** (`travel.canada_weather_get_canada_weather_alerts.get`): Get active official Environment Canada weather warnings, watches, and advisories nationwide ("ALL") or for any Canadian city, town, postal code/FSA, or coordinates.
- **Canada Air Quality Health Index (AQHI) & Wildfire Smoke** (`travel.canada_weather_get_canada_air_quality.get`): Get live Environment Canada Air Quality Health Index (AQHI 1-10+), risk category (Low, Moderate, High, Very High), wildfire smoke health advice for general and at-risk groups, and upcoming hourly AQHI forecasts for any Canadian city, town, postal code/FSA, or coordinates.
- **Canada 1840-2026 Historical Climate Extremes & LTCE Records** (`travel.canada_weather_get_canada_climate_records.get`): Get 1840-2026 stitched all-time weather extremes, winter snow history, decade trends (Ottawa, Toronto, Montreal, Calgary, Vancouver), and Environment Canada LTCE daily temperature and snowfall records for Canadian hubs.
