# Swapwire

Contractor license, permit and enforcement records for every US state and DC, plus quote checks.

Hosted MCP server `https://swapwire.ai/mcp`, listed in the official MCP registry as `ai.swapwire/contractor-licenses`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get license statistics by county and trade** (`tools.contractor_licenses_get_area_stats.get`): Counts for each county and trade in the dataset: licenses, how many carry workers' comp insurance or are exempt, how many have a suspension code, median years licensed and how many were issued in the last two years. Useful for saying whether one contractor's record is typical.
- **Get typical home job costs from public records** (`tools.contractor_licenses_get_prices.get`): Median and middle half (25th to 75th percentile) of what common home jobs cost, from two kinds of public record. (1) Rebate, loan and incentive program records in Oregon, New York, Massachusetts, Connecticut and Delaware: installed cost of heat pumps, solar, battery storage and weatherization, statewide and by county or city. (2) City permit files in 23 US cities and counties (San Francisco, Los Angeles, Seattle, Portland, Austin, Miami-Dade and others): the job value declared on the permit for water heaters (tank, tankless, heat pump), heat pumps, mini splits, furnaces, air conditioners, sewe
