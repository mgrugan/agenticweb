# StreamerSetup.cz

Czech and Slovak streamers and the gear they use, with sources and confidence levels.

Hosted MCP server `https://streamersetup.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/streamersetup`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.streamersetup_get_project_info.get`): Returns what StreamerSetup.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.streamersetup_get_important_links.get`): Returns the main public pages of StreamerSetup.cz with absolute URLs and short descriptions.
- **Vyhledání streamera** (`tools.streamersetup_search_streamers.search`): Finds Czech and Slovak streamers by name and returns their profile URL and how many gear items are documented. Returns at most 20.
- **Kdo používá danou techniku** (`tools.streamersetup_search_streaming_gear.search`): Searches the gear catalogue by product name or category and returns which streamers use each product, most used first. Returns at most 15 products.
- **Zvýraznění streamera** (`tools.streamersetup_get_streamer_highlight.get`): Returns the price and length of paid profile highlighting in VCZK (a virtual currency, not real money) and, for a given streamer, whether the highlight is active and until when. Highlighting only moves the profile up in the streamer catalogue and is labelled as paid; it does not affect statistics.
