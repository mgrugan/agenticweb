# Antojo

Dish and drink prices at restaurants across Uruguay: find a dish, compare where it costs less.

Hosted MCP server `https://menuapi.digitalshopuy.com/mcp`, listed in the official MCP registry as `com.cambio-uruguay.antojo/antojo`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search dishes and drinks** (`search.antojo_search_products.search`): Search menu items (dishes, drinks) across food places in Uruguay with their price, place and photo. Use sort=price_asc for the cheapest, distance with a zone or point for the nearest. One row per place with per_vendor=1.
- **Price statistics** (`search.antojo_price_stats.get`): Minimum, median and maximum price and number of places for a search, overall or grouped by city or vendor. Best tool to compare prices.
- **Search places (branches)** (`search.antojo_search_vendors.search`): Search food places that sell on PedidosYa: by name, city, neighbourhood or distance, with rating and menu size.
- **Price changes** (`search.antojo_price_changes.get`): Feed of menu price changes (rises, drops, new items) by city or place. Many first readings compare with old menus: check previousObservedAt.
- **Search restaurants (Google Maps)** (`search.antojo_search_places.search`): Every place to eat Google Maps lists in Uruguay, on PedidosYa or not, with rating, hours and phone.
- **Search restaurants' own menus** (`search.antojo_search_place_products.search`): Dishes from the menus restaurants publish on their own websites (dine-in prices, places not on PedidosYa).
