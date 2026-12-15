# AgentBack · BestPriceAPI Sandbox

Read-only Korean shopping sandbox for synthetic prices, coupon expiry and evidence. No checkout.

Hosted MCP server `https://bestpriceapi.com/mcp`, listed in the official MCP registry as `com.bestpriceapi/agentback`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_offers** (`tools.agentback_list_offers.get`): List synthetic Korean products and paid access examples with prices, coupon terms and sources.
- **get_offer** (`tools.agentback_get_offer.get`): Check a demo KRW total including shipping, discount, independent source URLs and expiration.
- **compare_savings** (`tools.agentback_compare_savings.get`): Compare the same synthetic item before and after a coupon, excluding unconfirmed cashback.
