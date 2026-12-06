# Vidé Vita

Vidé Vita supplements — live prices, stock, label amounts, warnings, reviews and checkout

Hosted MCP server `https://shop.vide.care/wp-json/vide/v1/mcp`, listed in the official MCP registry as `care.vide.shop/vide-vita`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **shop_info** (`finance.vide_vita_shop_info.get`): What this shop is, who runs it, how delivery, payment and returns work.
- **list_products** (`finance.vide_vita_list_products.get`): Every product on sale, with price, stock and a one-line summary.
- **search_products** (`finance.vide_vita_search_products.search`): Search the shop the way a customer would ask, in Thai or English — an ingredient, a concern, a brand.
- **get_reviews** (`finance.vide_vita_get_reviews.get`): Reviews customers left, for one product or the whole shop.
