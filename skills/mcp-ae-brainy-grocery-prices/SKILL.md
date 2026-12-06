# Brainy Prices — UAE Cost of Living

Source-backed UAE costs: groceries, schools, housing, transport, utilities, telecom and relocation

Hosted MCP server `https://prices.brainy.ae/mcp/v2`, listed in the official MCP registry as `ae.brainy/grocery-prices`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **costs_by_area** (`tools.grocery_prices_costs_by_area.get`): Use when asked about Dubai area costs; e.g. {"area":"JVC"}. Dubai areas ranked by monthly cost: rent, fees, bills (+school). Not full budgets.
- **costs_by_emirate** (`tools.grocery_prices_costs_by_emirate.get`): Use when asked about rent or bills by emirate. Compare emirates: rent, utilities, schools. Non-Dubai rent unknown.
- **data_sources** (`tools.grocery_prices_data_sources.get`): Use when asked about publishers, dates or paused data. Where each number comes from: publishers, licences, dates, paused sources.
- **dewa** (`tools.grocery_prices_dewa.get`): Use when asked about Dubai electricity or water tariffs. DEWA electricity/water: tariff slabs, or bill estimate from kwh (+water, VAT, fee).
- **fixed_monthly_costs** (`tools.grocery_prices_fixed_monthly_costs.get`): Use when asked about monthly bills or fixed costs. Monthly fixed costs for a household profile, with assumptions. Not a full budget.
