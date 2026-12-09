# TradeHouse prediction-market data

One normalized API for Polymarket, Kalshi, Limitless and Thales. Free tier, Pro from $29/mo.

Hosted MCP server `https://tradehouse.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire.tradehouse/tradehouse-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company info** (`finance.tradehouse_mcp_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`finance.tradehouse_mcp_list_pricing.get`): Current plans and prices in USD (monthly/yearly/one-time). No account needed.
- **Checkout link** (`finance.tradehouse_mcp_get_checkout_link.get`): Returns the TradeHouse pricing page, where a buyer can choose a plan and open checkout in a browser.
- **Search this site** (`finance.tradehouse_mcp_search_site.search`): Find pages on this site by keyword; returns url, title and summary.
