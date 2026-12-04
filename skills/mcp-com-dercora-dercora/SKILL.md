# Dercora

Search products from independent Shopify stores: prices, merchant offers and buy links.

Hosted MCP server `https://dercora.com/mcp`, listed in the official MCP registry as `com.dercora/dercora`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.dercora_search_products.search`): Search products from independent Shopify merchants. Returns products with a display price, store count, a Dercora product page `url`, and the merchant `buyUrl`. Pass `ships_to` (ISO country) so prices and availability match the buyer. Use `nextCursor` for more results.
