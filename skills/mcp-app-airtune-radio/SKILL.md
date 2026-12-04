# Airtune Radio

Search 50,000+ live radio stations: what's playing, on air now, recent songs, schedules, charts.

Hosted MCP server `https://airtune.app/mcp`, listed in the official MCP registry as `app.airtune/radio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search radio stations** (`search.radio_search_stations.search`): Find live radio stations in Airtune's catalogue of 50,000+ stations from 200+ countries. Search by name (typo-tolerant) and/or filter by country, genre, mood or language. With no query, returns the most popular stations matching the filters. Returns each station's slug (needed by the other tools) and its Airtune page URL, where the user can listen.
- **Programmes on air now** (`search.radio_airing_now.get`): Radio programmes on air right now (or starting within 30 minutes), across stations that publish a schedule, most popular stations first. Optionally limited to one country. Each item names the show, its station and the station's Airtune page.
- **Countries, genres, moods and languages** (`search.radio_list_categories.get`): The valid values for search_stations filters: country codes, genre slugs, mood slugs or language codes, each with a display name and the number of stations. Largest first.
