# Siami

Snow, ski, kite, diving and surf spots: today's conditions, forecast, schools, shops and events.

Hosted MCP server `https://siami.profblu.com/mcp`, listed in the official MCP registry as `com.profblu.siami/siami`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Siami spots** (`travel.siami_find_spots.search`): Lists Siami's snowboard, ski, kitesurf, diving and surf spots by sport, country and area (region, province, island or town), alphabetically, with the place, the country, the sports of each spot and its page. Responds in the requested language (lang: es, en, it).
- **Where conditions are best** (`travel.siami_best_spots_today.get`): Where conditions are best today, tomorrow or this weekend (Siami's “Where it's best” on /weather): spots ranked by their 1-5 score, with the website's rating and the wind, snow or waves of each, optionally for one sport, one country or around a spot. Responds in the requested language (lang: es, en, it).
- **Find schools and shops** (`travel.siami_find_businesses.search`): Schools, rentals, shops, dive centres, guides, surf camps and clubs listed on Siami's harbour, near a spot (by distance) or in a country, optionally for one sport and one kind, with what you can do there (buy, book, rent, train) and their page. Responds in the requested language (lang: es, en, it).
- **Countries with Siami spots** (`travel.siami_list_countries.get`): The countries with spots on Siami, most spots first, with how many spots each has per sport and the page that lists them. Optionally only for one sport. Responds in the requested language (lang: es, en, it).
- **Find competitions** (`travel.siami_find_events.search`): Snowboard, ski, kitesurf, diving and surf competitions on Siami: upcoming (default) or past, optionally for one sport, one country, around a spot or by words in the title, with dates, venue, series and their page. Responds in the requested language (lang: es, en, it).
- **Search Siami** (`travel.siami_search.search`): Searches Siami by name, without accents or capitals: spots (by name or place), schools and shops, athletes (their sport, country and best-known result) and upcoming events, each with a line of context and its page. Use it when you are not sure of a name. Responds in the requested language (lang: es, en, it).
