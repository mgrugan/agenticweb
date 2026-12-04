# Arzbin MCP Server

Live Iran exchange rates, gold, crypto, and Toman market data for AI agents.

Hosted MCP server `https://hub.arzbin.com/mcp`, listed in the official MCP registry as `com.arzbin/market-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get latest gold rates** (`finance.market_data_get_latest_gold_rates.get`): Returns latest Arzbin gold and coin rates in Toman. Data is indicative market data, not financial advice.
- **Get latest crypto rates** (`finance.market_data_get_latest_crypto_rates.get`): Returns latest curated Arzbin crypto prices in Toman and USD. Data is indicative market data, not financial advice.
- **Get latest fiat rates** (`finance.market_data_get_latest_fiat_rates.get`): Returns latest Arzbin fiat currency rates in Toman. Data is indicative market data, not financial advice.
