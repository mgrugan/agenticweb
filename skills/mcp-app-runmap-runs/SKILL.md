# Runmap: running route planner

Plan runs on a live map in the chat: loops by distance or time, splits, water on the way, GPX/FIT.

Hosted MCP server `https://runmap.app/mcp`, listed in the official MCP registry as `app.runmap/runs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find running races** (`places.runs_search_races.search`): Use this when the user looks for a running race to enter: "half marathons near Kraków in May", "a trail 50K in Italy this summer", "any 10K next weekend". Searches future road races, trails, ultras, cross-country and other running events around the world by place, date, distance and type. Returns races with date, town, distances, types and a page link. total is how many match; use offset for more. Entry fees and free places are not known: send the user to the race website.
- **Race calendar by month** (`places.runs_race_calendar.get`): Use this when the user plans a season or asks when to race: "what marathons are there in Spain this year", "help me plan my autumn". Takes the same filters as a race search and groups the races by month. Returns for every month how many races match and a few of them, the best confirmed first.
- **Find running shoes** (`places.runs_find_shoes.search`): Use this when the user is looking through current running shoes by type, brand, price, weight or plate: "carbon racers under $280", "what is new from Saucony", "which shoes come out in 2027". Covers road shoes released in 2026 and announced for 2027. Returns short facts for each shoe and a link. An empty list means nothing in the catalogue fits, not that no such shoe exists.
