# BoardGameDrop

Find board games, card games and editions at European web shops, with stock and shop links.

Hosted MCP server `https://boardgamedrop.com/mcp`, listed in the official MCP registry as `com.boardgamedrop/games`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.games_search_products.search`): Search the BoardGameDrop catalogue in any of its languages (typos are corrected). Returns products, best match to the query first, with their page URL, manufacturer list price and the lowest current shop offer in the locale's market.
- **Best deals** (`shopping.games_best_deals.get`): The largest real price drops right now in the locale's market: a shop's price against its own lowest price of the 30 days before (never a shop's own "was" price).
- **Categories** (`shopping.games_list_categories.get`): BoardGameDrop's category tree with product counts and page URLs.
- **Brands** (`shopping.games_list_brands.get`): Brands on BoardGameDrop (A–Z) with product counts and page URLs.
- **Designers** (`shopping.games_list_designers.get`): Designers credited on BoardGameDrop (most products first) with page URLs.
- **Shops** (`shopping.games_list_shops.get`): Shops with current prices on BoardGameDrop (most products first): markets, product count, the shop's page on BoardGameDrop and a link to the shop.
