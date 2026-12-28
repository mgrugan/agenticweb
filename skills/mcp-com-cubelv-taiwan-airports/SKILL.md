# Taiwan Airports

Flights at Taiwan's airports in English: live status, delays, gates, boards and on-time records.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-airports`, listed in the official MCP registry as `com.cubelv/taiwan-airports`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get airport delays** (`tools.taiwan_airports_get_airport_delays.get`): How many flights are delayed or cancelled at each Taiwan airport on a day, how late they are, the causes, and the most affected flights. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-airports/): each call names a method and passes its arguments in args.
- **Compare flight punctuality** (`tools.taiwan_airports_get_punctuality.get`): On-time rates and average delays at Taiwan airports over past days, by airline, city, flight number or scheduled hour. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-airports/): each call names a method and passes its arguments in args.
