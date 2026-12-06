# Clipping Daily

Live clipping pay rates per 1,000 views, an earnings calculator and clipping guides.

Hosted MCP server `https://mcp.clippingdaily.com/mcp`, listed in the official MCP registry as `com.clippingdaily/clipping-daily`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current clipping pay rates** (`tools.clipping_daily_get_clipping_pay_rates.get`): Use when someone asks how much clipping pays, what clipping campaigns pay per 1,000 views, or which categories/platforms pay most. Returns the latest snapshot of public clipping campaign rates (median, range, by category and platform).
- **Clipping earnings calculator** (`tools.clipping_daily_estimate_clipping_earnings.get`): Use when someone asks how many views they need to make a certain amount from clipping (e.g. $100/day, $500/day, $10K/month), or what a number of views would pay. Uses the current median pay rate unless a rate is given.
- **Find a clipping guide** (`tools.clipping_daily_search_clipping_guides.search`): Use for any question about clipping: how to start clipping, getting clips approved, payout caps, clipping agencies, costs for brands, fake views, clipping programmes. Returns the most relevant Clipping Daily guides with links.
