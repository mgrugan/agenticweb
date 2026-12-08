# Toys Hub

Browse Toys Hub: products, prices in ALL, stock, delivery and checkout links. Read-only, no sign-in.

Hosted MCP server `https://toyshub.al/mcp`, listed in the official MCP registry as `al.toyshub/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`finance.catalog_search_products.search`): Search Toys Hub's catalogue by words, category, age and price. Returns name, price, availability, photo, product page and a buy-now link for each match.
- **Categories** (`finance.catalog_list_categories.get`): All product categories with their slug, name, product count and page.
- **Store information** (`finance.catalog_get_store_info.get`): Who the store is and how buying works: delivery countries, cost and time, payment methods, returns, currency, languages and contact.
- **Delivery cost** (`finance.catalog_get_shipping_quote.get`): Delivery cost and time for a city, and whether the order qualifies for free delivery.
