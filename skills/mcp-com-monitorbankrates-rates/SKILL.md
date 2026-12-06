# MonitorBankRates

Live US bank and credit union rates, mortgage lenders, and housing and insurance indexes.

Hosted MCP server `https://mcp.monitorbankrates.com/mcp`, listed in the official MCP registry as `com.monitorbankrates/rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a bank or credit union** (`finance.rates_search_institutions.search`): Search MonitorBankRates' directory of 8,000+ U.S. banks and credit unions by name. Returns matches with type, home state, MBR health grade, how many rates are tracked, and the slug to pass to get_institution.
- **Housing affordability and insurance indexes** (`finance.rates_get_index.get`): MonitorBankRates proprietary indexes. "hai" = MBR Housing Affordability Index (daily; 100 = median household exactly affords the median home at today's average 30-year rate; higher is more affordable), with national score, state score and rank, and 90-day history; with a city, the city score, its rank in the state, and the home value, income and payment behind it. "hibi" = Home Insurance Burden Index and "aibi" = Auto Insurance Burden Index (annual; 100 = U.S. average burden; higher is heavier), with state rankings plus an estimated monthly homeowners or car insurance cost for the state or cit
- **List rate keys and states** (`finance.rates_list_rate_keys.get`): Lists every rate key accepted by get_best_rates and get_average_rates with its label, product group, and whether it is measured as APY (deposits) or APR (loans). Also lists U.S. state codes.
