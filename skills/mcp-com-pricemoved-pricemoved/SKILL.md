# PriceMoved

Waitlist-stage pricing-page monitor: plans and early pricing, plus a PriceMovedBot robots.txt check.

Hosted MCP server `https://pricemoved.com/mcp`, listed in the official MCP registry as `com.pricemoved/pricemoved`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **PriceMoved product info and early pricing** (`tools.pricemoved_product_info.get`): Facts about PriceMoved, a pricing-page change monitor that is waitlist-only today: what is available now, the planned Free/Starter/Pro plans (pages, check intervals, Slack, history) with early USD prices that are subject to change, the crawler user agent, and links to the waitlist, privacy policy and terms. No network calls. Same data as GET /api/product.
