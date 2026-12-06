# goseli data API: Polymarket, Hyperliquid P&L, Telegram gift floors

Polymarket & Hyperliquid wallet P&L/positions, Telegram gift floors. 20 free calls/day, then x402.

Hosted MCP server `https://api.goseli.com/mcp`, listed in the official MCP registry as `com.goseli/data-api`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Telegram gift floor prices** (`developer.data_api_telegram_gift_floors.get`): Floor prices of Telegram collectible gift collections on Fragment, in TON and USD, with 24h change and supply; refreshed hourly. Optional collection filter (slug or name substring). Price: $0.01 per call via x402 after the free daily quota.
- **Usage and pricing** (`developer.data_api_usage_info.get`): Free. Shows remaining free calls today, prices, and how to pay (x402).
