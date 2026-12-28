# AvalonQuant Crypto Futures Data

Crypto futures data: liquidations, funding, open interest and daily reports. Free, no key.

Hosted MCP server `https://avalonquant.com/mcp`, listed in the official MCP registry as `com.avalonquant/crypto-futures-data`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **market_overview** (`finance.crypto_futures_data_market_overview.get`): Price, 24h change, open interest, funding, long share and 24h liquidations per coin. Leave coins empty for all tracked coins.
- **what_stands_out** (`finance.crypto_futures_data_what_stands_out.get`): The three facts that stand out most right now, compared with the average of recent daily reports.
- **liquidations** (`finance.crypto_futures_data_liquidations.get`): Long and short liquidations over 1h, 4h, 12h and 24h, for one coin or all tracked coins, plus the split by exchange (all coins).
- **liquidation_history** (`finance.crypto_futures_data_liquidation_history.get`): Hourly long and short liquidations for one coin, saved by AvalonQuant since 2026-12-21. days: 1 to 7. Missing hours were not collected.
- **open_interest_history** (`finance.crypto_futures_data_open_interest_history.get`): Open interest by exchange (Binance, Bybit, OKX, Gate) with price. range: 24h (hourly), 7d (4-hourly) or 30d (daily).
- **what_happened_next** (`finance.crypto_futures_data_what_happened_next.get`): How often watched Bitcoin conditions happened before (extreme fear, negative or high funding, a 10% daily drop and others) and how often Bitcoin was higher a fixed number of days later. A count of history with its sample size, never a forecast.
