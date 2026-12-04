# Begad (UAE marketplace)

Search and compare products on Begad, a UAE marketplace: deals, delivery fees, tracking, cart links.

Hosted MCP server `https://begad.ae/api/agent/mcp`, listed in the official MCP registry as `ae.begad/shop`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.shop_search_products.search`): Search Begad's catalogue with the store's own search (English or Arabic, synonyms, spelling fixes). Returns products with price in AED (VAT included), running deal, stock, rating, seller, image, product URL and a one-item cart link. Use filters instead of putting prices or brands in the query when you can.
- **Browse categories** (`shopping.shop_list_categories.get`): Begad's departments, or the subcategories of one, with slugs and product counts. Use the slug as search_products.category.
- **Find brands** (`shopping.shop_list_brands.get`): Brands with products in stock, most products first, optionally filtered by name.
- **Today's deals** (`shopping.shop_list_deals.get`): Deal campaigns running now with their end time, and the biggest discounts in stock.
- **Seller stores** (`shopping.shop_get_store.get`): One seller store (description, verified brand, popular products), or the list of stores when store is left out.
- **Delivery, payment and returns** (`shopping.shop_get_store_policies.get`): How delivery, payment, returns and the lowest-price promise work at Begad, with links to the full policies.
