# ExactMelt

Metal and coin melt values

Hosted MCP server `https://exactmelt.com/api/mcp`, listed in the official MCP registry as `com.exactmelt/exactmelt-com`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate metal melt value** (`tools.exactmelt_com_calculate_melt_value.get`): Precious-metal melt value, fine content, unit rates and optional buyer-offer comparison from metal, purity, weight and construction. Includes current website quotes and a prefilled PDF-report link. Custom spot prices and mixed worksheets are supported.
- **Find coins** (`tools.exactmelt_com_find_coins.search`): Native precious-metal coin presets with issue years, images, metal specifications and current melt value per coin, filtered by name or metal.
- **Calculate gold–silver exchange** (`tools.exactmelt_com_calculate_exchange.get`): Gold-to-silver or silver-to-gold exchange weight at current website quotes, including sale discount, purchase premium and fees. Includes a prefilled PDF-report link.
