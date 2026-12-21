# goseli data API: Polymarket smart money, base rates, P&L; gift floors

Polymarket smart-money profiles, base rates, wallet P&L; Hyperliquid; TG gifts. 20 free calls/day

Hosted MCP server `https://api.goseli.com/mcp`, listed in the official MCP registry as `com.goseli/data-api`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Telegram gift floor prices** (`developer.data_api_telegram_gift_floors.get`): Floor prices of Telegram collectible gift collections on Fragment, in TON and USD, with 24h change and supply; refreshed hourly. Optional collection filter (slug or name substring). Price: $0.01 per call via x402 after the free daily quota.
- **Polymarket calibration table (base rates by price)** (`developer.data_api_polymarket_calibration.get`): How well do Polymarket prices predict outcomes? Calibration table from a volume-neutral sample of 1,931 resolved binary markets (2025-11..2026-11, price = last trade 24h before resolution): resolved-YES rate per price band with 95% CI, Brier score, favourite/longshot bucket ROI, by category (politics, crypto, sports, econ/other). Pass price=0.72 to get the matching band. For forecasting agents that need a prior. Price: $0.01 per call via x402 after the free daily quota.
- **Usage and pricing** (`developer.data_api_usage_info.get`): Free. Shows remaining free calls today, prices, and how to pay (x402).
