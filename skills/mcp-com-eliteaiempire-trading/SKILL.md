# Trading

Trading: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://trading.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/trading`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_pricing** (`shopping.trading_get_pricing.get`): List TradeHouse trading-journal plans and monthly USD prices.
- **get_checkout_link** (`shopping.trading_get_checkout_link.get`): Return a Stripe Checkout link for a plan (free, starter, pro, enterprise). A human opens it to pay; this call never charges.
