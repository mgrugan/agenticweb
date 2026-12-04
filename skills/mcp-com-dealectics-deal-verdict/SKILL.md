# Dealectics deal verdict

Ask before you buy: is this price a good deal, from buyer-approved offers.

Hosted MCP server `https://dealectics.com/mcp`, listed in the official MCP registry as `com.dealectics/deal-verdict`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find current deals for a need** (`shopping.deal_verdict_search_deals.search`): Use when someone wants a kind of product within a budget ('noise-cancelling headphones under 200 €') or one precise product. For a need that names no product ('a housewarming gift'), search one concrete product type you would suggest, not the need as said, and say the type is your suggestion. Returns at most five offers seen in the last three days in France or Germany, each with price, merchant link when known, separate relevance, deal-quality and purchase-feasibility signals, and its unknowns; or 'no_offer' with the reason. max_price, ship_to and exclude are hard limits. Offers marked 'lead' 
