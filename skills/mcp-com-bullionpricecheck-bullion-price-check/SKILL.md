# Bullion Price Check

Gold/silver price aggregator: 29 free tools incl. show_floor_sheet, spot_move_check. Not a dealer.

Hosted MCP server `https://bullionpricecheck.com/mcp`, listed in the official MCP registry as `com.bullionpricecheck/bullion-price-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get spot prices and gold-silver ratio** (`shopping.bullion_price_check_get_spot_prices.get`): Current USD gold, silver and platinum spot (checked hourly) and the gold-silver ratio. Use for a spot quote. Example: {}. Optional include (trade, cftc, digest, or all) adds market context.
- **List products or stack presets** (`shopping.bullion_price_check_list_catalog.get`): List tracked products or stack-worth presets. Set type to products or presets. Example: {"type":"products","metal":"gold"}.
- **Bullion Premium Index** (`shopping.bullion_price_check_get_premium_index.get`): Bullion Premium Index (CC BY 4.0): lowest and median premiums over spot, plus 7-day low and median. Example: {"metal":"silver"}.
- **Dealer coin leaderboard** (`shopping.bullion_price_check_get_dealer_leaderboard.get`): Dealer coin leaderboard for a 7-day or all-time window: ranks, coins, badges. Example: {"window":"7d"}.
