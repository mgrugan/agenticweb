# Candlr

Candles, indicators, key levels, open interest, funding, liquidity and the macro calendar.

Hosted MCP server `https://candlr.app/mcp`, listed in the official MCP registry as `app.candlr/market-data`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Market screener** (`tools.market_data_scan_market.get`): Find coins that match conditions, among the 250 largest by market cap that trade against USDT on Binance spot. Combine 24h/7d change, market cap, 24h volume, perpetual funding, RSI(14) and price against the 20, 50 or 200 EMA on an interval. RSI and EMA are checked on the 80 largest coins left after the other filters. Use it for questions like 'which coins are oversold on 4h?'.
- **Futures basis** (`tools.market_data_get_basis.get`): BTC or ETH futures basis: perpetual premium and funding on Binance, Bybit, OKX, Deribit and Hyperliquid; every dated future on Binance (USDⓈ-M and COIN-M), Deribit and OKX with its premium to the index and annualized basis; and the CME front month against spot.
- **Trading session statistics** (`tools.market_data_get_session_stats.get`): How a coin behaves in each trading session (Asia, London, New York, after the US close): average and median return, share of up days, average range, share of daily volume, and how often the day's high and low are set in that session; plus day-of-week stats, an hour-by-hour activity profile (UTC) and today's moves per session so far.
- **Cross-asset correlation** (`tools.market_data_get_correlation.get`): How a coin moves with macro assets: correlation and beta of its daily returns against the Nasdaq 100, S&P 500, US Dollar Index (DXY), US 10-year yield, gold, and BTC or ETH, over ~1 month, ~3 months and 1 year, plus a rolling 1-month correlation series.
- **Volatility and options** (`tools.market_data_get_volatility.get`): BTC or ETH options market from Deribit: DVOL (30-day implied volatility index) with its 1-year rank, 30-day implied vs realized volatility, 25-delta risk reversal and butterfly, ATM implied volatility per expiry (term structure), put/call open interest and max pain per expiry.
- **Crypto market overview** (`tools.market_data_get_market_overview.get`): The whole crypto market right now: total market cap and 24h change, 24h volume, BTC / ETH / USDT dominance, the Fear & Greed index and the altcoin season index.
