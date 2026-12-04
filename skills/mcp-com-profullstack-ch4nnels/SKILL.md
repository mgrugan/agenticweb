# ch4nnels

IPTV / channel lineups (ch4nnels.com)

Hosted MCP server `https://ch4nnels.com/mcp`, listed in the official MCP registry as `com.profullstack/ch4nnels`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search IPTV Services** (`tools.ch4nnels_search_iptv.search`): Search and rank IPTV and live-TV services by price, devices, resolution, trial, payment and country, and look for channels in their lineups. Returns providers (cheapest first; our own service is pinned and flagged featured) and any matching channels.
- **Search Channels** (`tools.ch4nnels_search_channels.search`): Find a channel by name across indexed IPTV lineups. Returns channel, category, country, quality and which provider carries it.
- **List IPTV Providers** (`tools.ch4nnels_list_providers.get`): Every provider in the register, cheapest first, with slug, kind and per-month price.
- **Search Seedboxes** (`tools.ch4nnels_search_seedboxes.search`): Search and rank seedbox providers by price, storage, port speed, unmetered traffic, apps (Plex, qBittorrent, rTorrent, the *arrs), datacenter country, type and payment. Returns providers cheapest first with the best matching plan; nothing is pinned, this site sells no seedbox.
