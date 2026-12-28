# Bullion Price Check

Gold/silver price aggregator: 29 free tools incl. show_floor_sheet, spot_move_check. Not a dealer.

Hosted MCP server `https://bullionpricecheck.com/mcp`, listed in the official MCP registry as `com.bullionpricecheck/bullion-price-check`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get spot prices and gold-silver ratio** (`shopping.bullion_price_check_get_spot_prices.get`): Current USD spot price of gold, silver and platinum (checked hourly) with the gold-silver ratio and the time the spot was read (spot_asof, data_as_of). Use for 'what is gold, silver or platinum at?' or to convert ounces between gold and silver. For what a coin or bar costs at dealers use get_dealer_prices; for how far spot has moved use spot_move_check. Palladium (live spot and 2 products) is tracked on the website and in /api/prices.json; these tools cover gold, silver and platinum. Example: {}. Optional include (trade, cftc, digest, or all) adds market context.
- **List products or stack presets** (`shopping.bullion_price_check_list_catalog.get`): List the tracked coins and bars (slug, name, metal, weight) or the stack-worth presets; filter by metal. Call it first to find the exact product slug that get_dealer_prices, true_cost, premium_over_spot and get_price_history need. Example: {"type":"products","metal":"gold"}. [Free for basic/single-product use; paid API key required for bulk dealer matrices or full multi-year history]
- **Bullion Premium Index** (`shopping.bullion_price_check_get_premium_index.get`): Bullion Premium Index (CC BY 4.0) for gold, silver or platinum: the lowest and median premium over spot across tracked US dealer prices, plus the 7-day low and median. Use to see how far above spot physical metal is selling in general. For one product's offers use get_dealer_prices. Example: {"metal":"silver"}.
- **Spot move check** (`shopping.bullion_price_check_spot_move_check.get`): How much gold, silver or platinum spot has moved over 1 hour, 24 hours or 7 days, and whether the move passes a percent threshold (default 1%). It reports a measured change against an earlier reading, not a forecast. For the current level use get_spot_prices. Example: {"metal":"gold","window":"24h"}.
