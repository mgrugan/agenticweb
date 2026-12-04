# PriceOfElectricity.com: U.S. electricity prices

U.S. electricity rates by state (EIA data): rankings, history, bill costs and peak hours.

Hosted MCP server `https://www.priceofelectricity.com/mcp`, listed in the official MCP registry as `com.priceofelectricity/electricity-prices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cheapest or most expensive states** (`data.electricity_prices_rank_states.get`): Lists U.S. states (50 + DC) ranked by average residential electricity rate, cheapest or most expensive first, from the latest EIA data, with links.
- **Utility peak (time-of-use) hours** (`data.electricity_prices_get_peak_hours.get`): Gets the peak, off-peak and super off-peak hours and per-kWh prices of a large utility's main time-of-use plan (e.g. PG&E, SCE, SRP, Duke Energy), checked against the utility's tariff. Omit utility to list the covered utilities.
- **Search PriceOfElectricity.com** (`data.electricity_prices_search_site.search`): Finds PriceOfElectricity.com pages (states, appliances, utilities, peak hours, guides, calculators) matching a query, with titles and links.
