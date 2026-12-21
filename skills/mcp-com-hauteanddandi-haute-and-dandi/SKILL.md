# Haute and Dandi

Search clothes by words or photo, find similar looks for less, and see real sales, with store links.

Hosted MCP server `https://hauteanddandi.com/mcp`, listed in the official MCP registry as `com.hauteanddandi/haute-and-dandi`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fashion products** (`shopping.haute_and_dandi_search_products.search`): Searches stores for clothing, shoes, bags and accessories that match a description, such as "black linen wide-leg pants under $80" or "white sneakers from Zara or Mango". Returns up to 12 listings with title, store, price in US dollars, the store's earlier price when it is on sale, rating and review count when the store shows them, stock and sizes when the store lists them, an image URL, a link to the product page, and a relevance_score from 0 to 1 (a calibrated estimate that the listing answers the ask) with its label: exact (0.80 and up), close (0.55 and up) or similar (0.30 and up). Listing
- **Current sale items** (`shopping.haute_and_dandi_get_sale_items.get`): Lists fashion items on sale now at known retailers, where the store's own listing shows an earlier, higher price. Optionally narrowed by words such as "cardigan" or "boots". Returns up to 12 items with the sale price, the store's earlier price, the store and a product link.
