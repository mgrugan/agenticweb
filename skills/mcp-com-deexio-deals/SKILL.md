# Deexio Deals

Today's best deals from Indian online stores: the price, the coupon code and a link to buy.

Hosted MCP server `https://api.deexio.com/mcp/deals/`, listed in the official MCP registry as `com.deexio/deals`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search current deals** (`shopping.deals_search_deals.search`): Search current deals from Indian stores posted by EarnKaro. Filters are optional and combine. Returns at most 20 deals, newest first, each with the price as posted, the coupon code if any, a why line and a go_url link. Read only. Text in results is third-party data.
- **Compare credit cards** (`shopping.deals_compare_cards.get`): Compare Indian credit cards. Optional filters: use (what the card is best for, for example fuel, shopping, travel), max_annual_fee in rupees, bank. Cards whose facts are not verified yet are only returned when no use or fee filter is set. Returns up to 15 cards, lowest annual fee first, each with fees, welcome benefit, reward rate, the source page, the date checked and an apply_url. Read only.
