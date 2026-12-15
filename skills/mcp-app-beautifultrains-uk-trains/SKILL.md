# Beautiful Trains: UK trains

Live UK train times and journey plans for Great Britain. Free, no key. Answers link to our app.

Hosted MCP server `https://api.beautifultrains.app/mcp/registry`, listed in the official MCP registry as `app.beautifultrains/uk-trains`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search UK stations** (`travel.uk_trains_search_stations.search`): Find UK railway stations by name or CRS code. Returns up to 10 matches, best first, each with its three-letter CRS code. Use it when a station name is ambiguous, then pass the CRS code to get_departures or plan_journey.
