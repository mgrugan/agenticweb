# Keel

Free crypto market MCP: order book walls, big trades, 150+ indicators, backtests, and chart setups.

Hosted MCP server `https://keelterminal.com/mcp`, listed in the official MCP registry as `com.keelterminal/keel`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search markets** (`finance.keel_search_markets.search`): Find Binance markets by coin name or ticker, for example "solana" or "doge".
- **List indicators** (`finance.keel_list_indicators.get`): Keel's indicators (over 150) with their settings. Search by name or idea, for example "trend", "volume" or "rsi".
- **List strategies** (`finance.keel_list_strategies.get`): Keel's ready-made trading strategies that the backtest tool can test.
- **Screener** (`finance.keel_screener.get`): Binance's biggest risers, fallers or most traded markets over the last 24 hours.
- **Prepare a chart setup** (`finance.keel_prepare_chart.get`): Change someone's Keel chart: market, candle length, chart type, layout, indicators, horizontal lines, price zones, drawings, price alerts, practice orders (pretend money) and a strategy to load. Returns a link; when they open it, Keel shows what will change and applies it only after they press Apply. Nothing is changed without their click, and nothing is stored on a server.
- **Explain a term** (`finance.keel_explain.get`): A plain-English explanation of a trading word, such as "order book", "wall", "candle" or "support and resistance".
