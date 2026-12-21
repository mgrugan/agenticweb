# Orbis Delhi

Delhi now: Metro and bus journeys, trains, flights, air, weather, official notices and places.

Hosted MCP server `https://orbis.thevelvetmischief.co.in/mcp`, listed in the official MCP registry as `app.web.myorbis/orbis-delhi`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a place in Delhi** (`travel.orbis_delhi_find_place.search`): Finds the Metro stations, bus stops and Orbis areas or places whose name matches some words ("Saket", "Rajiv Chowk", "Connaught Place"). Returns each with its kind, id and lines or routes, best match first. Use it when a name is unclear before planning a journey or reading a stop.
- **Delhi transit right now** (`travel.orbis_delhi_transit_now.get`): The city-wide picture of Delhi's transit at this moment: how many DTC buses are reporting live and on how many routes, each Metro line's service status and what is not normal on the Metro (alerts, closed gates, lifts down), and when each feed was last read.
- **Delhi airport's departures or arrivals** (`travel.orbis_delhi_airport_board.get`): Delhi (IGI) airport's departures or arrivals board for the next hours, by terminal if wanted: each flight's number, airline, city, scheduled and expected time and status.
- **Delhi right now: air, weather, GRAP** (`travel.orbis_delhi_delhi_now.get`): Delhi's air quality now (the city's index and band, the cleanest and worst stations, the main pollutant, CPCB's monitors), the GRAP pollution-control stage in force, and the weather now and today (temperature, feels like, humidity, wind, rain, sunrise and sunset).
- **Today's official notices for Delhi** (`travel.orbis_delhi_today_notices.get`): Today's official notices and alerts for Delhi as Orbis collects them from government and agency feeds (IMD weather warnings, CAQM pollution orders, traffic and civic notices): title, who issued it, severity, the areas named and the official link.
- **Places to go in Delhi** (`travel.orbis_delhi_places_to_go.get`): Orbis's guide to Delhi: places to visit (monuments, parks, markets, museums, stepwells, food streets) with why to go, how long a visit takes, the nearest Metro station, indoor or outdoor and the best time; walking trails through an area; and trips out of Delhi. Filter by words (a place, an area, a kind such as "market" or "park"), or leave empty for the editors' picks.
