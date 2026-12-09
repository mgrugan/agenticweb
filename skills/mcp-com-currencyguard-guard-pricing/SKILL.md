# CurrencyGuard Guard Pricing

FX protection for SMEs — price Guards, live spot/forward rates, settlement dates, and more.

Hosted MCP server `https://api.currencyguard.com/mcp`, listed in the official MCP registry as `com.currencyguard/guard-pricing`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Supported Currencies** (`shopping.guard_pricing_list_supported_currencies.get`): List the currency pairs currently available for Guard pricing. Always call this rather than assuming which pairs are supported — the list is configuration-driven and changes.
- **Explain Guard Product** (`shopping.guard_pricing_explain_guard_product.get`): Explain the Guard product using CurrencyGuard's approved product and FAQ content. Covers: what the Guard is, how it works, who it is for, how it compares to a forward or to doing nothing, and legal, regulatory, accounting, or eligibility questions. Compare the Guard only with a forward and with doing nothing, as the product text does. If asked to compare it with any other FX product, give the FAQ's definition of what the Guard is and is not, and do not build the comparison: no table, no matching of the Guard fee or the Guard rate to that product's terms.
