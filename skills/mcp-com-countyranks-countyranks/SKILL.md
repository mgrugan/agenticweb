# County Ranks

US county facts and rankings: income, home prices, taxes, crime, schools and climate.

Hosted MCP server `https://countyranks.com/mcp`, listed in the official MCP registry as `com.countyranks/countyranks`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a county** (`tools.countyranks_search_counties.search`): Find counties by name or state when you aren't sure of the spelling or which state it is in. Returns the FIPS code, population and page. If you know the county and state, go straight to get_county.
- **Rank counties by one figure** (`tools.countyranks_rank_counties.get`): The top or bottom counties for one figure, in the whole country or one state, such as the highest property tax bills in New Jersey. For several wishes at once, use best_counties.
- **Statistics on U.S. counties** (`tools.countyranks_county_statistics.get`): Checked numbers on U.S. counties as a whole, to cite in an article or an answer: how few counties hold half the population, growth and loss, income gaps, home prices, output, health care gaps and what county governments do. Each number comes with who measured it, the period, the sample, the origin and a link to cite. For the largest or smallest county by any figure, use rank_counties. To count the counties that meet a limit, such as those losing people, use find_counties.
