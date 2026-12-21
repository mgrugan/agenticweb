# GCC Brokers

GCC Brokers instrument specs, swaps, trading hours, quotes, accounts and economic calendar.

Hosted MCP server `https://gccbrokers.com/mcp`, listed in the official MCP registry as `com.gccbrokers/market-data`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tradable instruments** (`tools.market_data_list_instruments.get`): Lists the instruments GCC Brokers offers (forex pairs, metals, indices, commodities, crypto CFDs, futures, perpetuals), each with its gccbrokers.com page. Filter by category. Perpetuals are offered to selected clients on request.
- **Account types and conditions** (`tools.market_data_get_account_types.get`): The GCC Brokers live account types (Standard, Pro, Zero) with minimum deposit, pricing, typical spreads (last month, measured on the platform), commission, leverage and stop-out level, plus the Accounts page FAQ.
- **About GCC Brokers and its regulation** (`tools.market_data_get_company_info.get`): Who GCC Brokers is: the licensed entity, regulator and licence number (with the public register to verify it), the other companies behind the brand, the Dubai representative office, client protections and their limits, and contact pages.
- **Economic calendar** (`tools.market_data_get_economic_calendar.get`): Scheduled macroeconomic releases (CPI, payrolls, central-bank decisions, PMIs…) with time in UTC, currency, forecast, previous and actual values. Defaults to the next 7 days at medium and high importance.
- **GCC Brokers market insights** (`tools.market_data_list_insights.get`): Market analysis articles published by GCC Brokers, newest first, with title, summary, date and link. Optionally filter by words in the title or summary.
