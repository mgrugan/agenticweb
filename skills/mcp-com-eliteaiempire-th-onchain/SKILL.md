# TradeHouse Onchain

TradeHouse Onchain: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://th-onchain.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/th-onchain`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_pricing** (`shopping.th_onchain_get_pricing.get`): List OnChain plans and monthly USD prices.
- **get_checkout_link** (`shopping.th_onchain_get_checkout_link.get`): Return a browser link that redirects to Stripe Checkout for the selected plan.
- **get_whales** (`shopping.th_onchain_get_whales.get`): Free-tier whale trade sampler (top-10, 24h delayed).
