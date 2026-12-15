# Alchmate (OSRS & RS3)

Live OSRS & RS3 GE prices, High Alch margins, skill planners, money makers, and player hiscores.

Hosted MCP server `https://alchmate.com/mcp`, listed in the official MCP registry as `com.alchmate/alchmate`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Items By Name** (`tools.alchmate_search_items_by_name.search`): Search ALL OSRS or RS3 items by name (including expensive PvM/boss gear not in the High Alch table) to resolve item names to numeric `itemid`s and live GE prices (calls GET /items/{game_version}/search).
- **Get Alch Summary** (`tools.alchmate_get_alch_summary.get`): Retrieve summary alchemy price data for **High-Alch-viable** items in OSRS or RS3 (calls GET /summary/{game_version}; excludes expensive PvM/boss items far above their alch value). For general item-name lookups (e.g. Abyssal whip, Twisted bow, Bandos), use `search_items_by_name` instead. IMPORTANT: When checking High Alchemy profitability for an item, ALWAYS also call `get_item_price(itemid=561, game_version=...)` to fetch the current Nature Rune price and subtract it from `high_alch_value - buy_price`.
- **Get Top High Alch Items** (`tools.alchmate_get_top_high_alch_items.get`): Deterministically rank the most profitable High Alchemy items in OSRS or RS3 using stable (default), live, or official GE pricing. Call ONCE with the user's filters. If `items` is empty, report that no items matched the filters — do NOT retry with different price_type values or fall back to get_alch_summary/get_healthcheck.
- **Get Item Details** (`tools.alchmate_get_item_details.get`): Retrieve detailed metadata, alchemy values, stats, and requirements for a single item (calls GET /item/{itemid}/{game_version}). IMPORTANT: When checking High Alchemy profitability for this item, ALWAYS also call `get_item_price(itemid=561, game_version=...)` to get the current Nature Rune price rather than assuming or omitting the rune cost.
- **Get Item Price** (`tools.alchmate_get_item_price.get`): Retrieve recent prices and historical time-ago price snapshots for an item (calls GET /item/{itemid}/{game_version}/price). TIP: Call with `itemid=561` to check the live Nature Rune price whenever calculating High Alchemy profit.
- **Get Item Price Graph** (`tools.alchmate_get_item_price_graph.get`): Retrieve a compact historical price graph series (most recent `days` points) and summary analytics for an item (calls GET /item/{itemid}/{game_version}/price-graph).
