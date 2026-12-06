# AI ReFounder Shopping

Search products across independent online stores and get links to buy on each store's site.

Hosted MCP server `https://mcp.airefounder.com/shopper`, listed in the official MCP registry as `com.airefounder/shopping`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.shopping_search_products.search`): Search products across independent online stores by what the shopper wants. Returns title, store, price (and the was-price when discounted), stock, image and a link to buy on the store's site, best matches first.
