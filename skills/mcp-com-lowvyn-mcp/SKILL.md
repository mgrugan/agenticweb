# Lowvyn

Verify Canadian deals, find the same product cheaper across .ca retailers, track CAD price history.

Hosted MCP server `https://api.lowvyn.com/mcp`, listed in the official MCP registry as `com.lowvyn/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`shopping.mcp_get_categories.get`): List the product categories Lowvyn covers, with item counts. Useful for narrowing search_products calls.
- **Get current deals** (`shopping.mcp_get_deals.get`): Use this when a user asks what the good deals are in Canada right now, or for deals during a shopping event such as Black Friday, optionally in a category or under a price. Returns Lowvyn's current verified deals: during a shopping event, the event flyer, re-checked every 2 hours against each product's own price history; otherwise the weekly flyer, with prices re-confirmed. Each deal has the current price (CAD), what it is compared against (comparePrice, compareBasis), percent and dollars off, the Lowvyn Score and Deal Verdict, and the same id + canonicalUrl other tools accept. When the flyer 
- **List retailers** (`shopping.mcp_get_retailers.get`): List the Canadian retailers Lowvyn currently tracks, with item counts and last-update timestamps.
- **Search by need** (`shopping.mcp_intent_search.search`): Search the Canadian catalogue by a natural-language description of a NEED rather than keywords. Give it what the shopper actually wants (e.g. 'a quiet gaming laptop under $1500', 'a reliable stroller for travel') and it returns the best-matching products with their current price (CAD), Lowvyn Score, Deal Verdict, checkedAt and lowConfidence, plus what it understood (category, budget, must-haves). A relevance model does the matching; the deterministic deal gate decides the verdict and never inflates a deal. Use this when the user describes a use case, budget, or constraints instead of naming a 
- **Search products** (`shopping.mcp_search_products.search`): Search the Canadian product catalogue. Filter by category slug, max price (CAD), and retailer. Returns up to 20 matching products with current price, Lowvyn Score, checkedAt (when the price was last confirmed) and lowConfidence. Use this when a user is exploring what is available in a category rather than asking about a specific product. Each result carries an id + canonicalUrl you can pass to get_product, verify_deal, find_cheaper, or get_price_history.
