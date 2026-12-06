# SnowSure — Snow & Ski

Live ski snow, multi-model forecasts, powder rankings & a grounded Answer Engine for 800+ resorts.

Hosted MCP server `https://www.snowsure.ai/mcp`, listed in the official MCP registry as `ai.snowsure/snow`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Powder Reels storm timelapses** (`tools.snow_get_powder_reels.get`): Powder Reels — SnowSure archived storm timelapses with verified accumulation data burned into the frames ("Proof of Powder"). Use for "how much did it snow at X last night", "show me the storm at Alta", "biggest powder days this season", or any request for storm footage / timelapse / receipts. Returns reels newest-first with watch links.
- **Search resorts** (`tools.snow_search_resorts.search`): Search for ski resorts by name, country, region, or US state / Canadian province (name or code, e.g. "Idaho", "ID", "BC"). Returns matching resorts with basic conditions. Use for "find resorts in [location]" or "search [name]" queries.
