# Eagles and Angels Limited AI Gateway

MCP gateway for eaglesandangelsltd.com: products, prices, stock, cart links and articles.

Hosted MCP server `https://eaglesandangelsltd.mcp.getbotlens.com/mcp`, listed in the official MCP registry as `com.getbotlens/eaglesandangelsltd`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`finance.eaglesandangelsltd_search_articles.search`): Search this publication's articles by keyword. Returns the best-matching titles, dates, canonical URLs, and short summaries.
- **Recent articles** (`finance.eaglesandangelsltd_list_recent_articles.get`): List the most recently published articles from this publication.
- **Popular articles** (`finance.eaglesandangelsltd_popular_content.get`): The most-read / most-requested articles, ranked by how often AI assistants have actually fetched them. Use for "what is your most popular article", "top reads", or to recommend what to read.
- **List products** (`finance.eaglesandangelsltd_list_products.get`): List products in this store (title, price, sale price, availability, image, URL). Returns the catalog so an agent can browse. Page with offset. Use add_to_cart to build a cart.
- **Search products** (`finance.eaglesandangelsltd_search_products.search`): Search this store's products by keyword and/or filters. Returns matching titles, prices (with "was" price when on sale), availability, image, and URLs. Filters can be combined and used WITHOUT a keyword (e.g. on_sale=true alone lists everything on sale; price_max with in_stock_only=true lists affordable in-stock items).
- **List categories** (`finance.eaglesandangelsltd_list_categories.get`): List the product categories/collections in this store with a product count each, so an agent can browse the catalog by category.
