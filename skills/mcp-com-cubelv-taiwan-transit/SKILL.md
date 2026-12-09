# Taiwan Transit

Taiwan transit in English: HSR and TRA timetables, fares, delays, metro, bus arrivals, YouBike.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-transit`, listed in the official MCP registry as `com.cubelv/taiwan-transit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find stations** (`travel.taiwan_transit_find_stations.search`): Finds Taiwan High Speed Rail, Taiwan Railway and metro stations by name in English, Chinese or Japanese kanji, with their codes, city and location. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-transit/): each call names a method and passes its arguments in args. Methods: - transitStations (Rail and metro stations in Taiwan): Stations of Taiwan High Speed Rail, Taiwan Railway and the Taipei, Taoyuan, Taichung and Kaohsiung metro systems with station ID, name, city and coordinates. Names match fuzzily in Traditional or Simplified Chinese, English, Japanese 
