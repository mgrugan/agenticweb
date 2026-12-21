# PredictionTool

Live Polymarket and Kalshi odds with dated AI probability estimates. Free, read-only.

Hosted MCP server `https://predictiontool.ai/mcp`, listed in the official MCP registry as `ai.predictiontool/predictiontool`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search prediction markets** (`tools.predictiontool_search_markets.search`): Search live Polymarket and Kalshi prediction markets by topic (for example "bitcoin", "fed rate cut", "super bowl"). Returns each event with its open markets, the Yes price (the market's implied probability in percent), volume, closing date and link.
- **Busiest prediction markets** (`tools.predictiontool_top_markets.get`): The busiest live prediction markets on Polymarket and Kalshi right now, ranked by trading volume, with the Yes price, PredictionTool's AI estimate when there is one, and the gap between them. Filter by category.
