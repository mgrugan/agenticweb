# elevai Commerce Demo

Open demo shop: search products, place a 0.05 CHF order, create a PostFinance payment link.

Hosted MCP server `https://elevai.ch/mcp`, listed in the official MCP registry as `ch.elevai/commerce-demo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Produkte suchen** (`shopping.commerce_demo_search_products.search`): Durchsucht den Katalog des Onlineshops von elevai.ch nach einem Begriff und liefert Name, Preis, Waehrung und Produktseite. Ohne Begriff kommen die zuletzt aufgenommenen Produkte.
- **Search catalog** (`shopping.commerce_demo_search_catalog.search`): Search the product catalog des Onlineshops von elevai.ch by keyword (UCP name; same as search_products). Returns id, name, price, currency, stock and product URL. Without a query: the newest products. No sign-in needed. The id is the product_id for get_product and create_order.
