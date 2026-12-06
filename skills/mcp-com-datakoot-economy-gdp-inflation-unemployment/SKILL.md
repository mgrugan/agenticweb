# Economy Intel MCP

Macro data for AI agents: GDP, inflation, unemployment and more (World Bank, US BLS). No keys.

Hosted MCP server `https://economy.datakoot.com/mcp`, listed in the official MCP registry as `com.datakoot/economy-gdp-inflation-unemployment`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Indicators** (`finance.economy_gdp_inflatio_list_indicators.get`): List the indicators this server supports (World Bank + US BLS), with descriptions. Call this to discover what you can query.
