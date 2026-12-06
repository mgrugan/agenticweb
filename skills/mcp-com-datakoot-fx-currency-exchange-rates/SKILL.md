# Market Intel MCP

Live & historical FX rates and currency conversion for AI agents. No API keys.

Hosted MCP server `https://market.datakoot.com/mcp`, listed in the official MCP registry as `com.datakoot/fx-currency-exchange-rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **FX Rates** (`finance.fx_currency_exchange_fx_rates.get`): Get the latest foreign-exchange rates for a base currency (default USD), optionally limited to specific target currencies. Source: European Central Bank reference rates.
- **FX Currencies** (`finance.fx_currency_exchange_fx_currencies.get`): List the currencies supported for exchange-rate lookups, with their full names.
