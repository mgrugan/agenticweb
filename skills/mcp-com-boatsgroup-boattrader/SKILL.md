# BoatTrader Boat Listings Search (Live Inventory)

Search live BoatTrader boat listings: filter inventory, compare prices, read listing details.

Hosted MCP server `https://boattrader-mcp.live.boatsgroup.com/mcp`, listed in the official MCP registry as `com.boatsgroup/boattrader`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search-boats** (`search.boattrader_search_boats.search`): Search and browse current Boat Trader boats for sale across the U.S. Use this tool for active boat-shopping and recommendation workflows, including prompts such as “find me…”, “show me what’s available near me…”, “what should I look at?”, “what can I get for…?”, or “find alternatives like this.” Apply structured filters for make/model, location, price, size, year, condition, seller type, engines, equipment, and other supported specifications. Returns current listings with images and asking prices. Do not use it for general editorial or generic model-specification questions that do not require 
- **aggregate-search** (`search.boattrader_aggregate_search.search`): Research the current Boat Trader market across all matching active listings. Use for questions such as “how many are available?”, “what’s the current asking-price range?”, “what’s the average asking price?”, or “compare the current market for X vs Y.” Returns total matching inventory plus current asking-price statistics. Do not use this tool for browsing individual listings. It also takes user_intent and search_context, which are used with the filters to choose listings from cached context buckets and trending searches.
