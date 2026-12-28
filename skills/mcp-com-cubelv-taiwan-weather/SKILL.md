# Taiwan Weather

Taiwan weather in English: forecasts, typhoons, work and school closures, earthquakes, air quality.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-weather`, listed in the official MCP registry as `com.cubelv/taiwan-weather`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get typhoons and closures** (`travel.taiwan_weather_get_typhoons_and_closures.get`): Active typhoons with position, strength, forecast track and sea and land warnings, together with the work and school closures announced by each city and county, and past typhoon tracks. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-weather/): each call names a method and passes its arguments in args.
- **Get earthquake reports** (`travel.taiwan_weather_get_earthquakes.get`): Earthquake reports in and around Taiwan with time, epicenter, depth, magnitude and the intensity in each county, filterable by date, magnitude and place. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-weather/): each call names a method and passes its arguments in args.
- **Get air quality** (`travel.taiwan_weather_get_air_quality.get`): Air quality index (AQI) readings at monitoring stations with the main pollutant, PM2.5, PM10 and ozone, county summaries with the change over 24 hours, and air quality forecasts. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-weather/): each call names a method and passes its arguments in args.
