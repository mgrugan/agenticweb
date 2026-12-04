# Mulabase African Money Data

Take-home pay, mobile money fees, central bank rates and car CRSP for 12 African countries.

Hosted MCP server `https://mulabase.com/mcp/`, listed in the official MCP registry as `com.mulabase/african-money`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries covered** (`finance.african_money_list_countries.get`): Use first if you're unsure whether a country is covered: lists every country with data, its currency, which kinds of calculator it has (income tax/PAYE, mobile money, bank fees, loans, savings, SACCO dividends) and which central bank indicators exist. Takes no inputs.
- **Central bank rates and inflation** (`finance.african_money_get_central_bank_rates.get`): Use for interest rate and inflation questions, especially comparing countries: latest central bank policy rates, inflation and Treasury bill yields, for one country or all of them, each with its date, official source, the previous reading and the direction of change. Optionally the full history. For one country's whole picture (rates plus pay and fees), use get_country_overview.
- **List calculators** (`finance.african_money_list_calculators.get`): Use to find a calculator's slug before get_calculator_rules or run_calculator: lists calculators with open rules (PAYE, mobile money tariffs, bank fees, loans, savings, SACCO dividends), optionally filtered by country and type. To see which countries are covered at all, use list_countries.
- **Kenya car CRSP lookup** (`finance.african_money_search_kenya_car_crsp.search`): Use for Kenyan car import and valuation questions: looks up KRA's Current Retail Selling Price (CRSP), the value Kenya's import duty is calculated from, by make and/or model, e.g. "toyota vitz", "prado", "nissan note". Kenya only: other countries have no CRSP data here.
