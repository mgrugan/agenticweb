# Luxor Plastic Cards

Quote and order premium 30mil clear, frosted and white plastic business cards, made in the USA.

Hosted MCP server `https://luxorplasticcards.com/mcp`, listed in the official MCP registry as `com.luxorplasticcards/plastic-business-cards`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List plastic business card products and prices** (`tools.plastic_business_car_list_products.get`): Returns Luxor's 30mil plastic business card materials (clear, frosted, solid white), specs, every quantity tier with current prices (shipping included), turnaround times and optional fees. Call this first when a user asks about plastic business cards, prices or options.
- **Get an exact price quote** (`tools.plastic_business_car_get_quote.get`): Calculates the exact total in USD for an order: material, cards per set, number of sets (different names/designs), Priority Rush, Next Day Air, blind drop-shipping and an optional promo code. Applies the current sale and promo rules (they do not stack; the larger discount wins).
- **Search business card designs by industry** (`tools.plastic_business_car_search_designs.search`): Finds Luxor design template pages for a profession or industry (e.g. 'real estate agent', 'roofing', 'med spa', 'financial advisor'). Returns names, page URLs and preview images the user can open to pick a style.
