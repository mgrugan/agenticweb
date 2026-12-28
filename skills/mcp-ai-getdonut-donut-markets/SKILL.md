# Donut Markets

Compare Binance spot and Hyperliquid perpetual returns from client-supplied prices in basis points.

Hosted MCP server `https://getdonut.ai/markets/mcp`, listed in the official MCP registry as `ai.getdonut/donut-markets`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare spot and perpetual price returns** (`tools.donut_markets_donut_compare_spot_perp_retu.get`): Compare Binance spot and Hyperliquid perpetual price returns for BTC, ETH or SOL over the latest 1–168 completed UTC hours. For asset and hours alone, a compatible card reads public candles on the device, checks continuity, calculates both percentage changes and the signed gap in basis points, and provides the result to hosts that accept context. The remote response alone is a request plan, not prices. With supplied price boundaries, calculate directly without device reads. Excludes funding, fees and account P&L.
- **Prepare hourly candle requests** (`tools.donut_markets_donut_plan_hourly_candles.get`): Prepare the HTTP requests for clients that need to fetch hourly candles themselves. Returns matching Binance spot GET and Hyperliquid perpetual POST parameters and a calculator link for BTC, ETH or SOL. This plan contains no prices or computed returns.
