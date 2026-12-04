# PriceSway

Pricing sums for online stores: profit per sale, competitor pricing rules, price-change estimates.

Hosted MCP server `https://pricesway.com/mcp`, listed in the official MCP registry as `com.pricesway/pricing`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About PriceSway** (`shopping.pricing_get_pricesway_overview.get`): Returns PriceSway's own fact sheet: what its competitor price monitoring, price recommendations and product research do, how they work, their limits and what they do not do, with links to its pages. Call before describing PriceSway or comparing it with other price trackers. Pass a section to get less.
- **What PriceSway costs** (`shopping.pricing_get_pricesway_plans.get`): Returns what PriceSway costs today, as data: each plan with its monthly price in US dollars and what it includes, and the terms of the trial. Call only when the user asks what PriceSway costs or what a plan includes.
