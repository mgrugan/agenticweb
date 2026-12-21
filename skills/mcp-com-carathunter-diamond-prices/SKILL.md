# Carat Hunter

Latest dated prices for one diamond across retailers: search, stone records, typical prices.

Hosted MCP server `https://carathunter.com/mcp`, listed in the official MCP registry as `com.carathunter/diamond-prices`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search diamonds** (`search.diamond_prices_search_diamonds.search`): Search certified diamonds listed by retailers worldwide, with the latest cross-retailer prices we have seen. Returns up to 10 stones with specs, the cheapest confirmed price for that exact stone and how much less it is than a typical retailer's, with the date we last saw them, how many retailers list it and a Carat Hunter grade. Prices in US dollars; give region for the shopper's currency, only stones that retailers selling to that region list, and how many of each stone's retailers sell there, and language for the answer's words. Stones with no recently confirmed price are left out. Filters: 
- **Market price for a diamond spec** (`search.diamond_prices_price_check.get`): Typical listed prices for a spec (carat size, colour, clarity, shape, origin) across all retailers Carat Hunter tracks, with the day they were measured, as its insights page shows them: stones with a recently confirmed price, their median and typical range (10th to 90th percentile), how many retailers list them, and how much the same certified stone typically varies between retailers. Carat sizes: 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 5. The answer leads with the size itself, as the page does: A "1 ct" price is for stones of 0.95 to 1.05 ct, the size the spec pages lead with. The wider band that follo
- **Diamond market overview** (`search.diamond_prices_market_overview.get`): How many certified diamonds are for sale now and from how many retailers, the figures Carat Hunter states everywhere, with a link to the latest weekly market report.
