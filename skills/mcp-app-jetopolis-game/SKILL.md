# Jetopolis

Airline strategy game 1950-2030: live worlds, leaders, historical airlines, aircraft prices

Hosted MCP server `https://jetopolis.app/mcp`, listed in the official MCP registry as `app.jetopolis/game`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Live worlds** (`tools.game_list_worlds.get`): Public Jetopolis worlds open right now. There is one shared world for all players: a game day in it lasts 20 real minutes and it never pauses. Each row: name, server region, pace, start and end year, current game date and era, players and seats, players active in the last 24 hours, and a link to open the world. Personal worlds of players are private and never listed.
- **Historical airlines of a year** (`tools.game_historical_airlines.get`): Real airlines that operated in a given year (1950-2030) as the game knows them: name, IATA code when reliably known, home country and region, type, years of operation, and the countries each one served that year. Network data has decade precision: a country listed for the 1960s may have been added mid-decade. servedCountries lists destinations from home; when networkKnown is false only the home country is known. Sorted by the airline size in the dataset.
- **Aircraft catalog** (`tools.game_aircraft_catalog.get`): Aircraft types of the game catalog: seats in two classes, range, cruise speed, required runway, entry into service and end of production, and the list price in millions of US dollars of the entry-into-service year. With year, only types already flying that year are returned and availabilityInYear says whether they are sold new or only on the used market.
- **How to start playing** (`tools.game_how_to_start.get`): How to start playing Jetopolis: the steps from the first click to the first route, the world pace and links to the game and its guides. English or Russian.
