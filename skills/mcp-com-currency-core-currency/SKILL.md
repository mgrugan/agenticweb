# CurrencyCore

Currency rates, history from 1949, IMF PPP, and FX analytics for AI agents.

Hosted MCP server `https://mcp.currency-core.com/mcp`, listed in the official MCP registry as `com.currency-core/currency`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Country reference** (`finance.currency_list_countries.get`): Return the supported countries and their official currencies as an array of `{ code, name, currencies }`. Use to resolve a country name to its ISO alpha-3 code before `get_ppp_factor` or `analyze_ppp`, or to check which countries are covered. Use `list_currencies` for currency codes. Returns an array of `{ code, name, currencies }` (default full list; optional `limit`/`offset` params page results). Public tool: no sign-in and no API request billed.
- **Currency reference** (`finance.currency_list_currencies.get`): Return the full ISO 4217 currency catalogue as an array of `{ code, numeric, name, symbol }`. Use to resolve a currency name or symbol to its code, or to confirm a currency is supported before calling another tool, so a typo fails at selection rather than silently. Use `list_countries` for country codes. Non-ISO codes CNH, GGP, IMP, and JEP have an empty `numeric`. Returns an array of `{ code, numeric, name, symbol }` (default full list; optional `limit`/`offset` params page results). Public tool: no sign-in and no API request billed.
