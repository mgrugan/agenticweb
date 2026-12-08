# Elliott Wave Atlas

Daily Elliott Wave counts for 100 markets: targets, invalidation levels, time windows.

Hosted MCP server `https://elliottwaveatlas.com/mcp`, listed in the official MCP registry as `com.elliottwaveatlas/elliott-wave-atlas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered markets** (`tools.elliott_wave_atlas_list_markets.get`): Every covered market (about 100) with its latest called Elliott Wave count in one line, the date of the close it was made at, its invalidation price and a link to its page. Optionally limited to one group.
- **Search markets** (`tools.elliott_wave_atlas_search_markets.search`): Find covered markets whose symbol, name or group contains the query, e.g. 'semiconductor', 'yen', 'india', 'gold'. Returns one line per match with its called count, invalidation price and page link.
- **Recently changed calls** (`tools.elliott_wave_atlas_get_changes.get`): Markets whose called Elliott Wave count was changed or invalidated at recent closes, newest first, with the new call and a link. Use it to react only when a call moves instead of re-reading every market.
