# JENNi Shop Local

Search local store inventory by US ZIP, verify same-day delivery, and check out on JENNi.

Hosted MCP server `https://shop.jennipro.com/mcp`, listed in the official MCP registry as `com.jennipro.shop/shop-local`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.shop_local_search_catalog.search`): Search in-stock products JENNi can deliver to a 5-digit US ZIP: local delivery first, then ship-to-home. Every product returned can be ordered; price is per unit, before the delivery or shipping fee. A product with variants and no price is a size or colour family: buy one of its variants. Sized goods are often listed one size per product: put the size in the query and match it against size or title. Put a price limit in max_price, not the query; keep the query to brand, product type and size. If it returns product_not_found, search once more with fewer words before telling the shopper nothing 
