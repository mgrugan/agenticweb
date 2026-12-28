# Taiwan Deals

Products that dropped in price at Taiwan online stores, and whether a price is a good deal.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-deals`, listed in the official MCP registry as `com.cubelv/taiwan-deals`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get price drops** (`shopping.taiwan_deals_get_price_drops.get`): The products that dropped most in price since yesterday, or over up to 30 days, by category, store or budget, with the price before and now and the next cheapest store. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-deals/): each call names a method and passes its arguments in args.
