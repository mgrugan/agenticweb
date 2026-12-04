# Average Electric Bill

Is a U.S. electric bill normal? Compare kWh and rates with similar homes, by state and utility.

Hosted MCP server `https://averageelectricbill.com/mcp`, listed in the official MCP registry as `com.averageelectricbill/electric-bill`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Average electricity rate and bill by state** (`tools.electric_bill_get_state_electricity_stats.get`): Average residential electricity price (cents per kWh), monthly use, monthly bill, and 1- and 5-year price change for a U.S. state, D.C., or the U.S. overall, over the latest 12 months of EIA data. Omit `state` to get all 50 states and D.C., sorted by price.
- **Look up an electric utility's average rate** (`tools.electric_bill_find_utility_rate.search`): Search U.S. electric utilities and retail providers by name or initials (e.g. 'PG&E', 'Oncor', 'Duke Energy') and return each one's average residential price per kWh and customer count from EIA Form 861. These are what residential customers paid on average over the year, not current plan offers.
