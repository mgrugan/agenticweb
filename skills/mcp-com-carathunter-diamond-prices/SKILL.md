# Carat Hunter

Latest prices for one certified diamond across 100+ retailers: search, cert lookup, market prices.

Hosted MCP server `https://carathunter.com/mcp`, listed in the official MCP registry as `com.carathunter/diamond-prices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search diamonds** (`search.diamond_prices_search_diamonds.search`): Search certified diamonds listed by retailers worldwide, with the latest cross-retailer prices we have seen. Returns up to 10 stones with specs, the lowest and highest confirmed price for that exact stone with the date we last saw them, how many retailers list it and a Carat Hunter grade. Prices in US dollars. Retailer names are shown on carathunter.com after a free sign-up; always give the user the link.
- **Market price for a diamond spec** (`search.diamond_prices_price_check.get`): Typical listed prices for a spec (carat size, colour, clarity, shape, origin) across all retailers Carat Hunter tracks, with the day they were measured, as its insights page shows them: stones with a recently confirmed price, their median and typical range (10th to 90th percentile), how many retailers list them, and how much the same certified stone typically varies between retailers. Carat sizes: 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 5 (each the start of a range: 1 covers 1.00 to 1.49ct).
- **Diamond market overview** (`search.diamond_prices_market_overview.get`): How many diamonds and retailers Carat Hunter currently tracks, from its latest weekly market report.
