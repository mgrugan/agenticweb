# Cop

Shop Cop, a Canadian marketplace for sneakers, clothing and designer fashion, with checkout links.

Hosted MCP server `https://cop.boutique/mcp`, listed in the official MCP registry as `boutique.cop/cop`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find where to buy and the best price** (`shopping.cop_search_products.search`): Find where to buy a product in Canada and its best price on Cop (cop.boutique), a marketplace where many stores and brands sell sneakers, streetwear, designer fashion, accessories and more. Takes a product name, brand, style code, category or budget (« Jordan 11 size 10 », « black hoodie under $100 », « Christmas gift for a teen »). Returns in-stock products with the lowest price for each size across all of Cop's sellers, in CAD, and its offer_id (use offer_id in create_cart). Prices include no tax; delivery across Canada.
- **About Cop** (`shopping.cop_get_store_info.get`): What Cop is, how delivery, payment, returns and buyer protection work, and how to reach customer service.
