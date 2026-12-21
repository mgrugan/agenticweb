# EarthBrowser Live & Historical Earth Data

Live Earth weather, airports, quakes, storms, tides, lightning, US hail/storm history & 3D globe.

Hosted MCP server `https://earthbrowser.com/mcp`, listed in the official MCP registry as `com.earthbrowser/earth`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Live Earth Events** (`travel.earth_get_earth_now.get`): Returns ranked notable live events happening on Earth right now (major earthquakes, active tropical cyclones, wildfires, volcanic ash advisories, US FAA airport delays, aurora/solar eruptions, and global weather extremes) plus clickable 3D globe links.
- **Get Airport Weather & FAA Delays** (`travel.earth_get_airport_status.get`): Returns decoded live airport weather (METAR flight category, ceiling, visibility, wind, temperature), Terminal Aerodrome Forecast (TAF), and live US FAA ground stops/delays. Accepts ICAO code (KLAX, EGLL), IATA code (LAX, LHR), common name (ohare, heathrow), or omit for the global summary.
- **Get Live Earthquakes & ShakeMap** (`travel.earth_get_earthquakes.get`): Returns recent global earthquakes, earthquakes near a latitude/longitude, or detailed facts + aftershock sequence + USGS ShakeMap intensity for a specific USGS earthquake ID.
- **Get US Wildfires & Smoke Aloft** (`travel.earth_get_wildfire_and_smoke.get`): Returns active US wildfire perimeters (NIFC) and NOAA HMS satellite-detected smoke aloft nationwide or for a specific US state (accepts state name, 2-letter code like OR/CA, or slug like oregon-us).
- **Get Active Tropical Cyclones** (`travel.earth_get_tropical_storms.get`): Returns active hurricanes, typhoons, and tropical storms worldwide with sustained winds, central pressure, movement, and forecast advisories, or details for a specific ATCF storm ID.
- **Get Buoys, Aurora & Satellites** (`travel.earth_get_marine_and_space_weather.get`): Returns live ocean buoy sea state (wave height, swell, wind, water temperature), NOAA SWPC aurora/Kp forecast and solar wind, or satellite/ISS/Starlink orbital elements.
