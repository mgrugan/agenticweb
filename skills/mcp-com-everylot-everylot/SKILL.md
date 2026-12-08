# Everylot

Search used cars on dealer lots from your agent: listings near you, what a model costs, price drops.

Hosted MCP server `https://everylot.com/mcp`, listed in the official MCP registry as `com.everylot/everylot`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search used cars on dealer lots** (`shopping.everylot_search_listings.search`): Search dealer listings in plain words, optionally near a US zip or city/state. Returns vehicle facts, asking and previous prices, location, seller, page URLs and supported median asking-price comparisons. Comparisons match year, make, model, trim, state, a fixed 20,000-mile band, drivetrain, fuel and sale condition. They need eight cars at two other dealers, excluding this seller and VIN. Missing facts mean no assessment. Asking prices are not valuations. Physical condition, history, options and fees can differ. Confirm price and availability with the dealer. For good deals use sort=best_deal;
- **This week's price drops** (`shopping.everylot_price_drops.get`): Advertised price drops in the last seven days, largest first. Returns old/new prices and listing URLs. Optional state, city or zip radius.
- **Search** (`shopping.everylot_search.search`): Search Everylot used-car listings for use as a research source. Returns document ids, titles and URLs; read one with fetch.
