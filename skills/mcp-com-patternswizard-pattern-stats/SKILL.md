# PatternsWizard pattern and indicator statistics

Tested statistics of 179 chart and candlestick patterns and 362 indicator strategies, six markets.

Hosted MCP server `https://patternswizard.com/mcp/`, listed in the official MCP registry as `com.patternswizard/pattern-stats`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search patterns** (`data.pattern_stats_search_patterns.search`): List tested patterns with their headline result on one market and timeframe. Filter by name, family, direction or verdict, for example: which chart patterns beat chance on forex 4h. Patterns recorded on both breakout sides have no all row and are not listed: read them with get_pattern_stats.
- **Search indicator strategies** (`data.pattern_stats_search_indicators.search`): List the trading strategies taught on the indicator pages (RSI, MACD, moving averages, Bollinger Bands...) with their tested result against the rest of the market, after costs. Filter by indicator name, direction or verdict, for example: which indicator strategies beat the market on crypto daily bars. Without market and timeframe, each strategy gives its headline row.
- **Methodology** (`data.pattern_stats_get_methodology.get`): How the statistics are computed: principles, the meaning of every field and verdict, and data coverage (assets and date range per market and timeframe). The indicators key holds the same for indicator strategies.
