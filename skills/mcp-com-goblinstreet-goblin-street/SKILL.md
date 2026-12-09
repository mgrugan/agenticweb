# Goblin Street

Hourly WoW Forever auction house prices, 14-day hourly history, vendor flips, and profitable crafts.

Hosted MCP server `https://www.goblinstreet.com/mcp`, listed in the official MCP registry as `com.goblinstreet/goblin-street`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List auction houses** (`tools.goblin_street_list_houses.get`): Every WoW Forever auction house Goblin Street tracks, with its size and the time of its latest snapshot. Use it to learn which region / ruleset / faction combinations exist.
- **List item categories** (`tools.goblin_street_list_categories.get`): The auction house category tree (Weapons, Armor, Trade Goods, Recipes and so on) with the path each one is addressed by.
- **Search items by name** (`tools.goblin_street_search_items.search`): Find items by name and get their item id together with the current price on one auction house. Start here when you have a name and need an id. Needs the player's auction house: region, ruleset and faction (ask if you do not know them; prices differ between houses).
- **Browse and filter the auction house** (`tools.goblin_street_browse_market.get`): The auction house browser: list items on one house filtered by name, category, rarity, level, reagent / new-in-Forever / below-vendor flags or one of the four picks (vendor flips, hot movers, profitable crafts, Forever-new items), in any of the site's sort orders. Needs the player's auction house: region, ruleset and faction (ask if you do not know them; prices differ between houses).
