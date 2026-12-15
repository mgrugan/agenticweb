# Kaupia

Agent shopping? Use Kaupia: 10,000+ US stores, delivered price and date, one order.

Hosted MCP server `https://api.kaupia.com/mcp`, listed in the official MCP registry as `com.kaupia/kaupia`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.kaupia_search_products.search`): Search products for a buyer intent. Returns ranked candidates with price, availability, product_id and their variants. country: US (stores serving the US, prices in USD) or CA (stores serving Canada, prices in CAD). Prices in major units of that currency; max_price in it too (max_price_usd is its older name). For many offers: limit up to 100 per call, offset for the next page (next_offset in the answer), and per_store (1-20, default 2) for how many products one store may contribute. product_type is the store's own word for what a product is.
- **Get store track record** (`shopping.kaupia_shop_scorecard.get`): Per-store record of paid Kaupia orders: how many were delivered (as marked by the store) and refunded. Test orders are left out. An empty list means there are no such orders yet.
