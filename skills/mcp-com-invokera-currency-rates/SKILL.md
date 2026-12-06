# Currency Rates (ECB)

Latest and historical ECB foreign-exchange reference rates for 30+ currencies, via Frankfurter.

Hosted MCP server `https://invokera.com/r/currency-rates`, listed in the official MCP registry as `com.invokera/currency-rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_currencies** (`finance.currency_rates_get_currencies.get`): List all supported currencies. Returns every supported ISO 4217 currency code with its full English name. Returns: Map of currency code to currency name..
- **get_latest_rates** (`finance.currency_rates_get_latest_rates.get`): Get the latest exchange rates. Returns the most recent ECB reference rates. The base currency defaults to EUR unless "base" is given. Returns: Latest reference rates keyed by currency code..
