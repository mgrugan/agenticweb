# EuroKYB

Czech company and VAT checks, EU VAT validation, IBAN checksums and Czech National Bank rates.

Hosted MCP server `https://alertviz.com/api/eurokyb/mcp`, listed in the official MCP registry as `com.alertviz/eurokyb-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_cnb_exchange_rates** (`finance.eurokyb_mcp_get_cnb_exchange_rates.get`): Read Czech National Bank reference rates for the latest available fixing or a historical date. Omit currency to list rates. Supply currency and amount to return both its CZK equivalent and the foreign-currency equivalent of the same numeric amount in CZK. Check publishedDate for the actual fixing used.
