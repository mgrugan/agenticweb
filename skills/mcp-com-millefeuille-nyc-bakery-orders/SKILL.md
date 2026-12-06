# Mille-Feuille Bakery NYC — Menu & Pickup Orders

French bakery in NYC: live menu per store, allergens, pickup orders and gift cards paid by link.

Hosted MCP server `https://www.millefeuille-nyc.com/api/mcp`, listed in the official MCP registry as `com.millefeuille-nyc/bakery-orders`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Stores and opening hours** (`shopping.bakery_orders_get_locations.get`): List the Mille-Feuille Bakery stores in New York City: address, cross streets, nearest subway, opening hours (New York time) and the days set apart from the usual week (holidays, closures). Each store has a "slug": pass it as "location" to the other tools. "pickupOrders" says whether the store takes pickup orders online. Use this first for "where are you?", "are you open on…?" or before reading a menu.
