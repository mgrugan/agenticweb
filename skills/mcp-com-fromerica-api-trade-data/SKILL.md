# Fromerica U.S. Trade Data

Find U.S. manufacturers by product, plus U.S. tariffs (HTS), export data and party screening.

Hosted MCP server `https://api.fromerica.com/mcp`, listed in the official MCP registry as `com.fromerica.api/trade-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search U.S. import tariffs (HTS)** (`shopping.trade_data_search_us_tariffs.search`): Search the official U.S. Harmonized Tariff Schedule (USITC, refreshed daily) by product words or by an HTS code prefix. Returns up to 20 tariff lines with their general, special and column 2 duty rates and a link to each code's page on Fromerica.
- **Verify an FMC ocean freight forwarder / NVOCC license** (`shopping.trade_data_verify_fmc_license.get`): Check whether a company appears on the Federal Maritime Commission's list of licensed and bonded Ocean Transportation Intermediaries (ocean freight forwarders and NVOCCs), by company name or license number. Returns license number, type, location and renewal date.
- **Find a U.S. Schedule B export code** (`shopping.trade_data_find_schedule_b.search`): Search the official U.S. Census Bureau Schedule B (10-digit export classification used to file Electronic Export Information) by product words or by code prefix. Returns up to 50 codes with their official description and a link to each code's page (unit of quantity, when EEI is required, HS code used abroad, top U.S. export markets).
