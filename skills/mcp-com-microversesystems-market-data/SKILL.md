# Microverse Market Data

Live and historical L2 order books: 18 crypto exchanges, Kalshi and Polymarket, for AI assistants.

Hosted MCP server `https://mcp.microversesystems.com/mcp`, listed in the official MCP registry as `com.microversesystems/market-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List venues** (`finance.market_data_list_venues.get`): List every venue (exchange or market) with how many books we carry, how many are live, and whether history is available. Use the venue ids it returns in the other tools.
- **Kalshi perpetual futures** (`finance.market_data_get_kalshi_perps.get`): Kalshi perpetual futures: every contract with its live best bid/ask from our feed, contract size, underlying, reference and mark prices, funding cap, open interest, 24h volume and whether the market is open. asset_class filters (e.g. 'Crypto', 'Equity'). Stock perps follow stock-market hours.
- **Search prediction markets** (`finance.market_data_search_prediction_markets.search`): Search Kalshi event contracts and Polymarket markets by text (e.g. 'bitcoin', 'election', 'Fed'). Returns tickers with titles, strikes/outcomes, close times and live best bid/ask (probability, 0-1). Use get_order_book(venue, ticker) for the full book.
- **List available history** (`finance.market_data_list_history.get`): Dates with recorded order-book history, per venue (crypto exchanges, about the last 30 days). With a venue, also lists the symbols recorded on its most recent day.
