# FuelAzores

Official maximum fuel prices, effective dates and history for the Azores and Madeira.

Hosted MCP server `https://www.fuelazores.com/mcp`, listed in the official MCP registry as `com.fuelazores/fuel-prices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Official fuel prices** (`tools.fuel_prices_get_fuel_prices.get`): Read the latest verified and confirmed upcoming official maximum fuel prices, effective dates, review/freshness status, and sources. Optionally choose a region and fuel.
- **Fuel price history** (`tools.fuel_prices_get_price_history.get`): Read a bounded page of verified historical official fuel prices. Follow nextCursor until isDone; gaps mean missing evidence, not unchanged prices.
- **Fuel price guides** (`tools.fuel_prices_find_fuel_articles.search`): Find Portuguese and English guides to Azores and Madeira fuel prices, official sources, regional comparisons, refill calculations, refuelling as a visitor and using FuelAzores. Use an article id and language to retrieve its complete Markdown. Dated examples are not live prices.
