# Finland Right Now

Live conditions for travellers in Finland: weather, snow, daylight, northern lights and sights.

Hosted MCP server `https://finlandrightnow.com/mcp`, listed in the official MCP registry as `com.finlandrightnow/map`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Where travellers go, and what it is like there now** (`travel.map_destinations.get`): The 51 towns, ski resorts, fells and national parks of Finland that travellers go to, from Utsjoki in the north to Helsinki and the Åland Islands in the south, each with what it is and what it is like there right now: temperature (°C), snow depth (cm), cloud (0 clear to 8 overcast), the length of the day, and whether it is worth going out for northern lights in the coming night (yes, maybe, no, too_light or unknown), with the best hours. That estimate puts together the dark hours, the activity forecast for the latitude and the cloud forecast of the same hours. Sort them to choose where to go: 
- **Northern lights tonight: whether to go, where and when** (`travel.map_northern_lights.get`): Whether it is worth going out for northern lights in the coming night, where and at what time. The estimate puts together three things for each dark hour: whether it is dark, whether the storm index (Kp) forecast is enough for the latitude, and whether the sky is forecast to be open. worth_going_out is the answer (yes, maybe, no, too_light in summer, or unknown), advice says it in a sentence with the reason, and best_time has the hours to go out for. When it is not worth it at the place, better_place_nearby is the nearest place followed here, within 250 km, that has a good forecast. Without a 
