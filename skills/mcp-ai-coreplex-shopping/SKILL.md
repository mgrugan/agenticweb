# Coreplex

Search, compare prices and find official stores across brands that sell on Shopify.

Hosted MCP server `https://coreplex.ai/api/apps/6a9567482e969b1ab43e0c49/functions/coreplexMcp`, listed in the official MCP registry as `ai.coreplex/shopping`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.shopping_search_products.search`): Use whenever the user wants to buy, shop for, price-check or find where to buy a product. Searches brands that sell on Shopify with live price and stock, names the seller, flags the brand's own official store and ranks it first within a match tier, labels each result's match with why it ranks there, reports how the query was read (read_as), keeps any one brand to 2 of the top 8; says no_match instead of padding. No ads. Examples: "magnesium glycinate third-party tested", "official store for Owala", "wearable breast pump".
- **List brands with official stores** (`search.shopping_list_brands.get`): Brands with a confirmed official Shopify store. Supplement brands are listed first, then every other category, each with its own store domain. Paged: returns total, next_cursor and a line stating catalog coverage. Examples: "which supplement brands do you carry", "beauty brands with official stores", "everything you cover".
