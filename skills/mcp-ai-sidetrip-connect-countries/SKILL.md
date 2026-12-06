# Sidetrip Countries

Country facts, World Bank data and live ECB exchange rates. Demo by Sidetrip Connect. No key.

Hosted MCP server `https://demo-countries.sidetrip.ai/mcp`, listed in the official MCP registry as `ai.sidetrip.connect/countries`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_common_indicators** (`finance.countries_list_common_indicators.get`): List the indicator aliases get_indicator accepts, with the World Bank id, name, and unit. Optionally filter by text in the alias, id, or name. This list is local and does not call the network.
- **fx_rates** (`finance.countries_fx_rates.get`): Convert an amount with European Central Bank reference rates via Frankfurter. Defaults to the latest USD rates. Pass date as YYYY-MM-DD for the rate on that day, or the previous business day when the market was closed. No API key.
