# iGenius — магазин за Apple и техника

iGenius (igenius.bg), Sofia: search products, prices, stock, shipping; checkout link.

Hosted MCP server `https://igenius.bg/wp-json/agent-ready/v1/mcp`, listed in the official MCP registry as `bg.igenius/store`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Търсене на продукти** (`finance.store_search_products.search`): Search the catalogue by words (product name, model, brand, category, memory such as 256GB, colour; Bulgarian or English). Returns matching products with current price, availability and links. Filter by price and stock.
- **Доставка, плащане, връщане, контакт** (`finance.store_get_store_info.get`): Shipping methods and prices, countries shipped to, payment methods, what happens after an order, returns and policy pages, contact and address.
