# com.ainetcafe/netcafe-live-data

Live data: weather, air quality, FX, CN/HK/US stocks, IP geo, domain, SSL, China reachability.

Hosted MCP server `https://ainetcafe.com/mcp/data?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-live-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get current weather** (`travel.netcafe_live_data_get_weather.get`): Current weather and short forecast for a city or coordinates. Works for Chinese cities too.
- **Live exchange rates** (`travel.netcafe_live_data_exchange_rate.get`): Live currency exchange rate: one pair with conversion, or a major-currency table for a base currency.
- **Live air quality (AQI)** (`travel.netcafe_live_data_get_air_quality.get`): Live air quality for any city: US/European AQI, PM2.5, PM10, ozone.
- **IP geolocation** (`travel.netcafe_live_data_ip_lookup.search`): IP address geolocation and ISP: country, region, city, ISP, timezone.
