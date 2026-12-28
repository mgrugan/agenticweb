# ElectricBillMath

U.S. electricity prices from EIA data: appliance running cost, state rates and rankings. Read-only.

Hosted MCP server `https://electricbillmath.com/mcp`, listed in the official MCP registry as `com.electricbillmath/electricity-prices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Appliance running cost** (`data.electricity_prices_appliance_cost.get`): Estimate the electricity cost of running a device: per hour, month and year, from its wattage and daily hours, at a U.S. state's or the national average residential price.
- **Compare states** (`data.electricity_prices_compare_states.get`): Compare or rank U.S. states by average residential electricity price, monthly bill, usage or latest monthly price. Leave states empty to rank all 50 states and DC.
