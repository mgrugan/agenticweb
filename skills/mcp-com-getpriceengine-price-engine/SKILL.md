# Price Engine

Get Price Engine tracks competitor prices across your SKUs and tells you where each price is.

Hosted MCP server `https://getpriceengine.com/api/mcp`, listed in the official MCP registry as `com.getpriceengine/price-engine`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`shopping.price_engine_get_pricing.get`): Get pricing summary and pricing page URL for Price Engine
- **Get sample** (`shopping.price_engine_get_sample.get`): Get free sample/checker link for Price Engine
- **Run check** (`shopping.price_engine_run_check.get`): Search published Price Engine pages by keyword, or get the free checker link.
- **Get checkout** (`shopping.price_engine_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`shopping.price_engine_get_analytics.get`): Public catalog analytics: Published Price Engine pages catalog (22 live files).
