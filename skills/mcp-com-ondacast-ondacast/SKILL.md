# OndaCast

Find live radio stations, podcasts, free audiobooks, song charts and the radio guide on OndaCast.

Hosted MCP server `https://ondacast.com/mcp`, listed in the official MCP registry as `com.ondacast/ondacast`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search radio stations** (`search.ondacast_search_stations.search`): Search live radio stations in the OndaCast catalogue by name, with optional country, genre and language filters. Returns up to `limit` stations with an OndaCast page link for listening. It is for finding a station to listen to or play: each result links to the station's OndaCast page. Only stations that play in a web browser over a secure connection are listed. Country, genre and language use the English names shown in OndaCast's filters.
- **Search podcasts** (`search.ondacast_search_podcasts.search`): Search podcasts in the OndaCast catalogue by title or topic, with an optional language filter. Returns up to `limit` shows with an OndaCast page link. When OndaCast has no match, it may list shows from a public podcast directory that are not on OndaCast yet; the add_podcast tool can add one.
- **Search audiobooks** (`search.ondacast_search_audiobooks.search`): Search the public-domain audiobooks in the OndaCast catalogue by title or topic, with an optional language filter. Returns up to `limit` audiobooks with an OndaCast page link.
- **Get the live charts** (`search.ondacast_get_charts.get`): Get OndaCast's live song or artist chart, counted from what stations played, for the last 24 hours or 7 days, worldwide or for one country. Returns ranked entries with plays and OndaCast page links.
- **Radio guide: on air now** (`search.ondacast_radio_guide_now.get`): List radio shows on air right now in OndaCast's radio guide, with their hosts, when they end in the show's own time zone, and the stations that carry them, each with an OndaCast page link. Optional country and genre filters.
- **OndaCast facts and figures** (`search.ondacast_catalog_facts.get`): Get verifiable facts about OndaCast: what it offers and how large the catalogue is, as figures rounded down and refreshed weekly, with links to its main pages.
