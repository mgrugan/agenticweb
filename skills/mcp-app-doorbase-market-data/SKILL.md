# app.doorbase/market-data

US rental market data by zip: rent, cap rates, vacancy, hazard risk, rent trends. Free, no auth.

Hosted MCP server `https://doorbase.app/mcp`, listed in the official MCP registry as `app.doorbase/market-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search US rental markets by zip** (`finance.market_data_search_markets.search`): Which US zip codes match these rental-market criteria? Filters 30,000+ US zip codes by state, cap rate, vacancy, rent, population, home value, and renter share. Returns matching zips with key investor metrics and a doorbase.app link for each. Cap rates are a modeled band; min_cap_rate matches the band's high end.
- **Top rental markets leaderboard** (`finance.market_data_top_markets.get`): Which US rental markets look strongest right now? National (or single-state) leaderboard: zips with the highest estimated cap-rate bands among markets with population of 10,000+ and complete rent, vacancy, and home-value data. Cap rates are a modeled band.
