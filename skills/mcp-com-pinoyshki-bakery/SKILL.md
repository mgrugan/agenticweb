# Pinoyshki Bakery

Browse Pinoyshki Bakery's menu, check an order against its rules, and get the checkout link.

Hosted MCP server `https://bot.pinoyshki.com/mcp`, listed in the official MCP registry as `com.pinoyshki/bakery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse the Pinoyshki menu** (`tools.bakery_get_menu.get`): Pinoyshki Bakery's menu with prices and photos, from the bakery's live data. lane 'today' is today's counter menu (what can be ordered on Toast for pickup today or a later day; sold-out items are left off); lane 'catering' is the catalogue for ordering 3 days to a week ahead, with sizes (full-size, bite-size dozen, half dozen).
- **Search the Pinoyshki menu** (`tools.bakery_search_menu.search`): Find menu items by a few words (a filling, a pastry, 'vegan', 'ube'), across today's counter menu and catering. Each match comes with its price, a short description, a photo URL and the allergens the bakery lists. Custom cakes are not in it; they are designed with cake_options.
- **Design a custom cake** (`tools.bakery_cake_options.get`): Custom decorated cakes for any occasion (a birthday, anniversary, graduation, baby shower, retirement, holiday or office party): the cake sizes and prices (with candles and a card), flavors, the earliest day, what the bakery does not make, photos of past cakes, and the design questions to settle. A cake is ordered through check_order with its cake details.
